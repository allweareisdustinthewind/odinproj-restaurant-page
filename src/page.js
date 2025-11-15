import { getSizeOfContent } from './utils.js'

// Base class of all pages with common functionality
export class CommonPage {
   #is_active;        // If true, then is the actual page active
   #content_to_hide;  // Page which was previously active. This page will be hidden in switching phase
   #content_to_show;  // Page to activate. This page will be shown after switching

   constructor() {
      this.#is_active = false;
   }

   get active() {
      return this.#is_active;
   }

   set active(value) {
      this.#is_active = value;
   }

   // Creates new empty page with default parameters
   create_page(page_id, hidden) {
      const obj = getSizeOfContent();
      const page = document.createElement('div');
      page.style.position = 'absolute';
      page.style.left = `0`;
      page.style.top = `0`;
      page.style.width = `${obj.width}px`;
      page.style.height = `${obj.height}px`;

      // By request hide new page after creation
      if (hidden)
         page.style.opacity = '0';

      // Each page becomes unique id  
      page.setAttribute('id', page_id);

      return page;
   }

   // Callback in animation to switch from one page to another
   #hide_page(trans_level) {
      trans_level -= 0.03;

      // If #content_to_hide is complete transparent, then delete it from DOM and break the animation
      if (trans_level < 0) {
         this.#content_to_hide.remove();
         this.#content_to_show.style.opacity = '1';
         return;
      }

      // Tune transparency in both pages
      this.#content_to_hide.style.opacity = trans_level;
      this.#content_to_show.style.opacity = 1.0 - trans_level;

      // Proceed with animation
      requestAnimationFrame(() => {
         this.#hide_page(trans_level);
      });
   }

   // Function to switch from actual page to another
   switch_to_page(page_to_show) {
      this.active = false;
      page_to_show.active = true;

      // Create content in page to show
      page_to_show.createPageContent();

      this.#content_to_hide = document.querySelector(`#${this.page_id}`);
      this.#content_to_show = document.querySelector(`#${page_to_show.page_id}`);

      this.#hide_page(1.0);
   }
}