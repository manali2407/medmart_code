import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from "./footer-component/footer-component";
import { FAQComponent } from "./faqcomponent/faqcomponent";
import { ProductsComponent } from "./products-component/products-component";
import { CatlogueComponent } from "./catlogue-component/catlogue-component";
import { TrustBarComponent } from "./trust-bar-component/trust-bar-component";
import { InfoBarComponent } from "./info-bar-component/info-bar-component";
import { NavbarComponent } from "./navbar-component/navbar-component";
import { HeroComponent } from "./hero-component/hero-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FooterComponent, FAQComponent, ProductsComponent, CatlogueComponent, TrustBarComponent, InfoBarComponent, NavbarComponent, HeroComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('medmart');
}
