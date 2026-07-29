import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '@features/auth/services/auth/auth-service';

@Component({
  selector: 'app-dashboard-layout',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatButtonModule,
    MatToolbarModule,
    MatIconModule,
    MatListModule,
  ],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.scss',
})
export class DashboardLayout {
  isHandset = signal<boolean>(false);
  isSideNavOpen = signal<boolean>(false);
  private _breakpointObserver = inject(BreakpointObserver);
  private _authService = inject(AuthService);

  constructor() {
    this._breakpointObserver.observe([Breakpoints.Handset]).subscribe((result) => {
      this.isHandset.set(result.matches);
    });
  }

  toggleSideNav() {
    this.isSideNavOpen.set(!this.isSideNavOpen());
  }

  closeSideNavOnMobile() {
    if (this.isHandset()) {
      this.isSideNavOpen.set(false);
    }
  }

  logout(){
    this._authService.logout();
  }
}
