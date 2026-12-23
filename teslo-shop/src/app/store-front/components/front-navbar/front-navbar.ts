import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'front-navbar',
  templateUrl: './front-navbar.html',
})
export class FrontNavbar {}
