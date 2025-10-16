import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';
import { Observable } from 'rxjs/internal/Observable';
import { interval } from 'rxjs/internal/observable/interval';
import { map } from 'rxjs/internal/operators/map';
import { Subject } from 'rxjs/internal/Subject';



export type Theme = 'light' | 'dark';
export interface AppState {
  currentUser: string | null;
  theme: Theme;
}

@Injectable({
  providedIn: 'root'
})
export class SharedService {
  
  private _message = new BehaviorSubject<string>('');
  readonly message$ = this._message.asObservable();


  setMessage(value: string): void {
    this._message.next(value);
  }

  
  uppercase(value: string): string {
    return (value ?? '').toUpperCase();
  }

  
  readonly notifications$ = new Subject<string>();

  private readonly _appState = new BehaviorSubject<AppState>({
    currentUser: null,
    theme: 'light',
  });
  readonly appState$ = this._appState.asObservable();

  setUser(user: string | null) { this._patch({ currentUser: user }); }
  setTheme(theme: Theme)       { this._patch({ theme }); }
  notify(message: string)      { this.notifications$.next(message); }

  private _patch(p: Partial<AppState>) {
    this._appState.next({ ...this._appState.getValue(), ...p });
  }

  readonly notificationss$ = new Subject<string>();


  
  private readonly _user = new BehaviorSubject<string | null>(null);
  readonly user$ = this._user.asObservable();

  setsUser(name: string | null) { this._user.next(name); }
  notifys(msg: string) { this.notifications$.next(msg); }

}
