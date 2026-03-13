import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Carousel } from "./carousel/carousel";
import { Footer } from './footer/footer';
import { Card } from "./card/card";
import { Contact } from "./contact/contact";
import { Accordion } from "./accordion/accordion";
import { Home } from "./home/home";

@Component({
  selector: 'app-root',
  imports: [Navbar, Footer, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('sample2');
}
