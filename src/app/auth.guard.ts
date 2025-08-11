
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
 providedIn: 'root'
})

export class authGuard implements CanActivate{

  constructor(private router: Router){}

  canActivate(): boolean{
    const isLoggedIn = !!localStorage.getItem('token');

    if(isLoggedIn){
      return true;
    }else{
      alert('Please Login First!')
      this.router.navigate(['/login'])
      return false;
    }
  }
}
