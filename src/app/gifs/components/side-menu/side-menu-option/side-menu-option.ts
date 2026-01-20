import { Component } from '@angular/core'
import { RouterLink, RouterLinkActive } from "@angular/router";

interface MenuOption {
  icon: string;
  label: string;
  route: string;
  subLabel: string;
}


@Component({
  selector: 'gifs-side-menu-option',
  imports: [RouterLink, RouterLinkActive

  ],
  templateUrl: './side-menu-option.html',
 
})
export class SideMenuOption {
  
menuOptions: MenuOption[] = [
  {
    icon: 'fa-solid fa-chart-line',
    label: 'trending',
    subLabel: 'Gifs Pooulares',
    route : '/dashboard/trending'
  },

   {
    icon: 'fa-solid fa-magnifying-glass',
    label: 'Buscador',
    subLabel: 'Buscar Gifs',
    route : '/dashboard/search'
  }


]


 }
