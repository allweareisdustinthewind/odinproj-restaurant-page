import {PageHome} from './pageHome.js';
import {PageMenu} from './pageMenu.js';
import {PageAbout} from './pageAbout.js';
import backgroundImage from './img/background.jpg'
import {getPosOfImageInPage} from './utils.js'

// Main class of application
export class App {
   #idxPageHome;  // Index of page 'Home'
   #idxPageMenu;  // Index of page 'Menu'
   #idxPageAbout; // Index of page 'About'
   #pages;        // All pages to display 

   constructor () {
      this.#idxPageHome = 0;
      this.#idxPageMenu = 1;
      this.#idxPageAbout = 2;
      this.#pages = [];
      this.#pages.push (new PageHome ());
      this.#pages.push (new PageMenu ());
      this.#pages.push (new PageAbout ());
   }

   // Makes center of image of main page semi transparent
   #makeCenterWhite () {
      const content = document.querySelector ('#content');
      const obj = getPosOfImageInPage ();
      
      const canvas = document.createElement ('canvas');
      canvas.width  = obj.dst_width;
      canvas.height = obj.dst_height;
      
      const context = canvas.getContext ('2d');
      context.filter = "contrast(0.95) saturate(0.26) brightness(1.25)";
      
      const img = document.querySelector ('body > img');
      context.drawImage (img, obj.src_pos_x, obj.src_pos_y, obj.src_width, obj.src_height, 0, 0, obj.dst_width, obj.dst_height);

      content.appendChild (canvas);
   }

   // Append background image to body
   #appendBackground () {
      const body = document.querySelector ('body');
      const rc = body.getBoundingClientRect ();
      const img = document.createElement ('img');
      img.width = rc.width;
      img.height = rc.height;
      img.src = backgroundImage;
      img.alt = 'Background';

      // Save original size of background's image in pixels in img-object
      img.setAttribute ('data-orig-width', '2560');
      img.setAttribute ('data-orig-height', '1199');
      
      // After loading of background show content of page 'Home'
      img.addEventListener ('load', ()=> {
         this.#makeCenterWhite ();
         let page = this.#pages [this.#idxPageHome];
         page.active = true;
         page.createPageContent (false /*hidden*/);
      });

      body.appendChild (img);

      // Set background image above all other elements of page
      document.querySelector ('header').before (document.querySelector ('body > img'));
   }

   // Callback to serve clicking on buttons to switch of pages
   #processClick (ev, pageIndex) {
      ev.preventDefault ();

      const cur_page = this.#pages [pageIndex];
      if (cur_page.active)
         return;

      let page_to_hide;

      for (let page of this.#pages) {
         if (page.active) {
            page_to_hide = page;
            break;
         }
      }

      page_to_hide.switch_to_page (cur_page);
   }

   // Main function of application
   run () {
      // Append background image to main page
      this.#appendBackground ();

      // Binden click-functions to buttons
      document.querySelector ('#btnHome').addEventListener ('click', (ev) => { this.#processClick (ev, this.#idxPageHome); });
      document.querySelector ('#btnMenu').addEventListener ('click', (ev) => { this.#processClick (ev, this.#idxPageMenu); });
      document.querySelector ('#btnAbout').addEventListener ('click', (ev) => {this.#processClick (ev, this.#idxPageAbout); });
   }
}