import {inject} from '@angular/core';
import {type ActivatedRouteSnapshot, type RouterStateSnapshot} from '@angular/router';

import {AuthService} from '../services/auth.service';

export const authGuard = (
    _route: ActivatedRouteSnapshot,
    _state: RouterStateSnapshot,
): boolean => {
    const authService: AuthService = inject(AuthService);

    return authService.isAuthenticated;
};
