import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FORMSPREE_CONFIGURED, FORMSPREE_ENDPOINT } from '../../core/config';

export type FeedbackStatus = 'idle' | 'sending' | 'ok' | 'error';

const GAMES = [
  { value: 'ruby-es', label: 'Pokémon Rubí (ES)' },
  { value: 'sapphire-es', label: 'Pokémon Zafiro (ES)' },
  { value: 'emerald-es', label: 'Pokémon Esmeralda (ES)' },
  { value: 'other', label: 'Otro' },
  { value: 'unknown', label: 'No lo sé' },
] as const;

@Component({
  selector: 'app-feedback-page',
  imports: [ReactiveFormsModule],
  templateUrl: './feedback-page.html',
  styleUrl: './feedback-page.scss',
})
export class FeedbackPage {
  private readonly http = inject(HttpClient);
  private readonly fb = inject(FormBuilder);

  readonly games = GAMES;
  readonly configured = FORMSPREE_CONFIGURED;
  readonly status = signal<FeedbackStatus>('idle');
  readonly errorDetail = signal('');

  readonly form = this.fb.nonNullable.group({
    game: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]],
    version: [''],
    email: ['', Validators.email],
  });

  submit(): void {
    if (!this.configured) {
      this.status.set('error');
      this.errorDetail.set('Falta configurar el endpoint de Formspree en config.ts.');
      return;
    }
    if (this.form.invalid || this.status() === 'sending') {
      this.form.markAllAsTouched();
      return;
    }

    const { game, message, version, email } = this.form.getRawValue();
    const gameLabel = this.games.find((g) => g.value === game)?.label ?? game;

    this.status.set('sending');
    this.errorDetail.set('');

    const body: Record<string, string> = {
      game: gameLabel,
      message: message.trim(),
      _subject: `XeinLab feedback — ${gameLabel}`,
    };
    if (version.trim()) {
      body['version'] = version.trim();
    }
    if (email.trim()) {
      body['email'] = email.trim();
      body['_replyto'] = email.trim();
    }

    this.http.post(FORMSPREE_ENDPOINT, body, { headers: { Accept: 'application/json' } }).subscribe({
      next: () => {
        this.status.set('ok');
        this.form.reset({ game: '', message: '', version: '', email: '' });
      },
      error: (err: HttpErrorResponse) => {
        this.status.set('error');
        this.errorDetail.set(
          err.status === 0
            ? 'No se pudo conectar. Revisa la red e inténtalo de nuevo.'
            : 'No se pudo enviar el reporte. Inténtalo más tarde.',
        );
      },
    });
  }
}
