import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeadBar } from "./components/head-bar/head-bar";
import { SearchBar } from './components/search-bar/search-bar';
import { Auto } from './interfaces/Auto';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeadBar, SearchBar, ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('showroom-auto');
    selectedAuto:Auto|null=null
   selectAuto(auto:Auto) {
    this.selectedAuto=auto;
    console.table(this.selectedAuto);
   }
  autoList:Auto[] = [
    {     id:1,
      brand: "Mercedes Benz",
      model: "C-CLASS",
      price: 230,
      power: 9,
      photo: "c-class.jpg",
      availability  :4,
      description:"The Mercedes-Benz C-Class is a line of luxury compact executive cars, known for blending sporty exterior styling with a sophisticated, high-tech interior. It features advanced technology like a digital cockpit, and many models include a mild hybrid system for efficiency and boost."
    },
    {
      id:2,
      brand: "Mercedes Benz",
      model: "GLA",
      price: 203,
      power: 8,
      photo: "gla.png",
      availability  :4,
            description:"The Mercedes-Benz GLA is a compact luxury SUV, based on the A-Class platform, available with petrol and diesel engines, in front-wheel drive or all-wheel drive (4MATIC). It is characterized by modern technologies, innovative driver assistance systems, an enhanced design and high level of comfort, making it the smallest SUV in the brand's lineup."
    },
    {
      id:3,
      brand: "Mercedes Benz",
      model: "GLE",
      price: 450,
      power: 17,
      photo: "gle.jpg",
      availability  :4,
            description:"The Mercedes-Benz GLE is a luxury SUV known for its combination of sportiness and luxurious comfort, available in several versions, including hybrid models and high-performance 'Mercedes-AMG' versions. The range includes models such as the 'Urban Edition', 'Hybrid Drive', 'AMG Line', 'Mercedes-AMG 53 4MATIC+', and 'Mercedes-AMG 63 S 4MATIC+'. The vehicle is distinguished by its spacious and luxurious interior, intelligent technology, and driver-focused design."
    },
    {
      id:4,
      brand: "Jaguar",
      model: "F-Pace",
      price: 399,
      power: 16,
      photo: "fpace.jpg",
      availability  :4,
            description:"The Jaguar F-PACE is a luxury SUV that blends performance and design, featuring a refreshed exterior including new headlights, a redesigned grille, and more dynamic exterior finishes. The interior has been reimagined to be luxurious and spacious, equipped with the Pivi Pro infotainment system with a large 11.4-inch touchscreen, premium materials, and a selection of seats and colors."
    },
    {
      id:5,
      brand: "Jaguar",
      model: "E-PACE",
      price: 350,
      power: 12,
      photo: "epace.jpg",
      availability  :4,
      description:"The Jaguar E-PACE is a compact luxury SUV that combines sporty design with modern technology. It features a driver-focused interior, an 11.4-inch infotainment screen, plug-in hybrid powertrains, and personalization options such as the R-Dynamic trim. The driving experience is agile, with all-wheel-drive options and a suspension designed to balance performance and comfort."
      
    },
    {
      id:6,
      brand: "Audi",
      model: "Q3 CROSSBACK",
      price: 230,
      power: 9,
      photo: "q3.jpg",
      availability  :3,
      description:"The Audi Q3 is a compact luxury SUV that offers a blend of sporty performance, advanced technology, and stylish design. It features a high-quality interior with the MMI infotainment system, virtual cockpit, and various driver assistance systems. The Q3 is available with a range of efficient engines and quattro all-wheel drive, making it suitable for both urban and off-road driving."
    },
    {
      id:7,
      brand: "Audi",
      model: "Q5",
      price: 350,
      power: 16,
      photo: "gla.png",
      availability :3,
      description:"The Audi Q5 is a midsize luxury SUV that combines practicality with performance. It features a spacious interior, advanced technology, and a range of efficient engines. The Q5 is equipped with the latest Audi infotainment system, virtual cockpit, and various driver assistance features, making it a versatile choice for families and individuals alike."
    },
    {
      id:8,
      brand: "Audi",
      model: "A3 BACK",
      price: 145,
      power: 8,
      photo: "a3.png",
      availability :3,
      description:"The Audi A3 is a compact luxury car that offers a blend of sporty performance, advanced technology, and stylish design. It features a high-quality interior with the MMI infotainment system, virtual cockpit, and various driver assistance systems. The A3 is available in sedan and hatchback (Sportback) versions, with a range of efficient engines and quattro all-wheel drive options."
    },
    {
      id:9,
      brand: "BMW",
      model: "X2 SDRIVE PACK",
      price: 245,
      power: 8,
      photo: "x2.jpg",
      availability :3,
      description:"The BMW X2 is a compact luxury SUV that combines sporty design with dynamic performance. It features a driver-focused interior, advanced technology, and a range of efficient engines. The X2 offers agile handling and a distinctive coupe-like silhouette, making it a stylish choice for those seeking both performance and practicality."
    },
    {
      id:10,
      brand: "BMW",
      model: "IX",
      price: 432,
      power: 11,
      photo: "IX.jpg",
      availability :3,
      description:"The BMW iX is an all-electric luxury SUV that represents BMW's commitment to sustainable mobility. It features a futuristic design, advanced technology, and a spacious interior. The iX offers impressive electric range, rapid acceleration, and cutting-edge driver assistance systems, making it a flagship model in BMW's electric vehicle lineup."
    },
    {
      id:11,
      brand: "BMW",
      model: "X3 HYBRIDE",
      price: 355,
      power: 11,
      photo: "x3.jpg",
      availability :3,
      description:"The BMW X3 Hybrid is a luxury compact SUV that combines the versatility of the X3 with the efficiency of a plug-in hybrid powertrain. It features a spacious and high-quality interior, advanced technology, and a range of driver assistance systems. The hybrid system provides an electric-only driving mode for short distances, while still delivering the performance and driving dynamics BMW is known for."
    },
    {
      id:12,
      brand: "Land Rover",
      model: "Range Rover Evoque",
      price: 340,
      power: 9,
      photo: "evoque.png",
      availability  :4,
      description:"The Land Rover Range Rover Evoque is a compact luxury SUV known for its stylish design, off-road capability, and premium features. It offers a range of efficient engines, advanced technology, and a luxurious interior. The Evoque is designed to provide a comfortable and refined driving experience, both on and off the road."
    },
    {
      id:13,
      brand: "Land Rover",
      model: "Defender 90",
      price: 398,
      power: 21,
      photo: "defender.jpg",
      availability  :4,
      description:"The Land Rover Defender 90 is a rugged and capable off-road SUV that combines classic design with modern technology. It features a short wheelbase, advanced off-road capabilities, and a durable interior. The Defender 90 is designed for adventure, offering a range of engines, including mild hybrid options, and is equipped with the latest driver assistance systems to enhance safety and performance in challenging terrains."
    },
    {
      id:14,
      brand: "Land Rover",
      model: "Range Rover",
      price: 702,
      power: 24,
      photo: "range.jpg",
      availability  :4,
      description:"The Land Rover Range Rover is a full-size luxury SUV that epitomizes opulence, performance, and off-road capability. It features a refined and spacious interior, advanced technology, and a range of powerful engines, including hybrid options. The Range Rover is renowned for its smooth ride, cutting-edge driver assistance systems, and ability to tackle challenging terrains while providing unparalleled comfort and luxury."
    },
    {
      id:15,
      brand: "Alfa Romeo",
      model: "Stelvio",
      price: 268,
      power: 18,
      photo: "stelvio.png",
      availability  :11,
      description:"The Alfa Romeo Stelvio is a luxury SUV that combines sporty performance with Italian design flair. It features a dynamic driving experience, a stylish and well-appointed interior, and advanced technology. The Stelvio offers a range of powerful engines, including turbocharged options, and is known for its agile handling and distinctive Alfa Romeo styling."
    },
    {
      id:16,
      brand: "Alfa Romeo",
      model: "Giulia",
      price: 198,
      power: 18,
      photo: "Giulia.jpg",
      availability  :11,
      description:"The Alfa Romeo Giulia is a luxury sports sedan that combines Italian design, performance, and advanced technology. It features a driver-focused interior, sharp handling, and a range of powerful engines, including turbocharged options. The Giulia is known for its dynamic driving experience, stylish design, and premium features, making it a standout choice in the luxury sedan segment."
    }
  ];  
}

