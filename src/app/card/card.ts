import { Component } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  courses = [
    {
      id: 1,
      title: 'Angular',
      description: 'Learn Angular from scratch',
      image: 'https://angular.io/assets/images/logos/angular/angular.png'
    },
    {
  id: 2,
  title: 'BCom',
  description: 'Bachelor of Commerce (BCom) is a three-year undergraduate program that focuses on commerce, finance, accounting, and business management.',
  image: 'bcom.png'
},
 {
  id: 3,
  title: 'MCom',
  description: 'Master of Commerce (MCom) is a two-year postgraduate program that focuses on advanced commerce, finance, accounting, and business management.',
  image: 'mba.png'
},
{
  id: 4,
  title: 'MBA',
  description: 'Master of Business Administration (MBA) is a postgraduate degree that focuses on business management and leadership.',
  image: 'mba.png'
},
{
  id: 5,
  title: 'MBA',
  description: 'Master of Business Administration (MBA) is a postgraduate degree that focuses on business management and leadership.',
  image: 'mba.png'
},
{
  id: 6,
  title: 'MBA',
  description: 'Master of Business Administration (MBA) is a postgraduate degree that focuses on business management and leadership.',
  image: 'mba.png'
}


  ]
}
