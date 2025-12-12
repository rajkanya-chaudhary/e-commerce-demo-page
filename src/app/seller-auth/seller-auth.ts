import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Seller } from '../services/seller';

@Component({
  selector: 'app-seller-auth',
  standalone: true, 
  imports: [FormsModule],
  templateUrl: './seller-auth.html',
  styleUrl: './seller-auth.css',
})
export class SellerAuth implements OnInit {
  constructor(private seller:Seller){}
  ngOnInit():void{}
  signUp(data:object):any
  {
      // console.warn(data);
      this.seller.userSignUp(data).subscribe((result)=>{
        console.warn(result)

      });
  }

}
