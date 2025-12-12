import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { Home } from './home/home';
import { Header } from './header/header';
import { App } from './app';
import { SellerAuth } from './seller-auth/seller-auth';



@NgModule({
  declarations: [
    App,
    Header,
    Home,
    SellerAuth,
    SellerAuth,
    
  ],
  imports: [
    BrowserModule,
    AppModule,
    FormsModule,
    HttpClientModule,
   
    
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }