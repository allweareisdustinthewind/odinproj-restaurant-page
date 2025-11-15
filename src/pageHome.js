import { CommonPage } from './page.js';
import { getSizeOfContent } from './utils.js';

// Class with functionality of page 'Home'
export class PageHome extends CommonPage {
   #radius;     // Radius of logo in center of page in pixels
   #text;       // Text to draw around logo
   #grad_step;  // Distance between letters in logo's text in grad

   constructor () {
      super ();

      this.#radius = 200;
      this.#text = "- RAMSAY'S KITCHEN BY GORDON RAMSAY ";
      this.#grad_step = 360.0 / this.#text.length;
   }

   // Get position of next letter in logo's text  with respect to given grad
   #getCharPosition (x, y, grad) {
      const grad_in_radians = Math.PI * grad / 180.0;
      const x_pos = Math.floor (x + this.#radius * Math.cos (grad_in_radians));
      const y_pos = Math.floor (y + this.#radius * Math.sin (grad_in_radians));
      return {x_pos, y_pos};
   }

   // Append next letter to text around logo
   #addCharToCircle (content, char, x, y, grad) {
      const obj = this.#getCharPosition (x, y, grad);
      const div = document.createElement ('div');
      div.className = 'text_on_circle';
      div.innerText = char;
      div.style.left = `${obj.x_pos}px`;
      div.style.top = `${obj.y_pos}px`;
      div.style.transform = `rotate(${grad + 90}deg)`;
      content.appendChild (div);
   }

   // Draw text around logo in center of page
   #drawTextOnCircle (content, x, y) {
      let grad = 90;
      for (let i = 0; i < this.#text.length; ++i, grad += this.#grad_step) 
         this.#addCharToCircle (content, this.#text.charAt (i), x, y, grad);
   }

   // Main function to fill a page with content
   createPageContent (hidden = true) {
      const content = document.querySelector ('#content');
      const div = this.create_page (this.page_id, hidden);
      const obj = getSizeOfContent ();

      // Calculate center or page
      const middle_x = obj.width / 2;
      const middle_y = obj.height / 2;

      let pos_x = `${middle_x - 100}px`;
      let pos_y = `${middle_y - 140}px`;

      // Draw letter 'R' in logo
      const label_R = document.createElement ('div');
      label_R.innerText = `R`; 
      label_R.style.left = pos_x;
      label_R.style.top = pos_y;
      label_R.className = 'text_restaurant_name';
      div.appendChild (label_R);

      pos_x = `${middle_x - 10}px`;
      pos_y = `${middle_y - 90}px`;

      // Draw letter 'K' in logo
      const label_K = document.createElement ('div');
      label_K.innerText = `K`; 
      label_K.style.left = pos_x;
      label_K.style.top = pos_y;
      label_K.className = 'text_restaurant_name';
      div.appendChild (label_K);

      // Draw text around a logo
      const pos_center_x = middle_x - 10;
      const pos_center_y = middle_y - 45;
      this.#drawTextOnCircle (div, pos_center_x, pos_center_y);

      content.appendChild (div);
   }

   get page_id () {
      return 'page_home';
   }
}