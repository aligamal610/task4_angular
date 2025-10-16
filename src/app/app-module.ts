import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Parent } from './components/parent/parent';
import { Child } from './components/child/child';
import { FormsModule } from '@angular/forms';
import { A } from './components/a/a';
import { B } from './components/b/b';
import { Sender } from './components/sender/sender';
import { Logger } from './components/logger/logger';
import { Header } from './components/header/header';

@NgModule({
  declarations: [
    App,
    Parent,
    Child,
    A,
    B,
    Sender,
    Logger,
    Header
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
