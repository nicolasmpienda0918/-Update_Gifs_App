import {Component } from '@angular/core';
import { SideMenuOption } from "./side-menu-option/side-menu-option";
import { SideMenuHeader } from "./side-menu-header/side-menu-header";
import { environment } from '../../../../environments/environment';




@Component({
  selector: 'gifs-side-menu',
  imports: [SideMenuOption, SideMenuHeader],
  templateUrl: './side-menu.html',
  
})
export class SideMenu { 

  envs = environment;


}
