import { Component, EventEmitter, Input,Output } from '@angular/core';
import { Auto } from '../../interfaces/Auto';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-search-bar',
  imports: [CurrencyPipe],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css'
})
export class SearchBar {
 @Input() autos: Auto[] = [];

 @Output() onSelectAuto = new EventEmitter<Auto>();
 
SelectedAutos: Auto[] = [];

 selectAutoList(brand: string) {
  this.SelectedAutos=this.autos.filter(x=>
    x.brand.toLowerCase().startsWith(brand.toLowerCase())
  )  
}
  showDetails(auto: Auto) {
    this.onSelectAuto.emit(auto);
    
  }

  autoCardBody() {
    return {
      'bg-light': true,
      'text-dark': true,
      'border': true,
      'border-primary': true,
      'mb-3': true,
      'p-3': true
    };
  }
}
