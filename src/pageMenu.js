import { CommonPage } from './page.js';
import snacks_tuna_tartar from './img/menu/snacks/tuna_tartar_small.jpg';
import snacks_shrimp_coctail from './img/menu/snacks/shrimp_coctail_small.jpg';
import mains_beef_wellington from './img/menu/main/beef_wellington_small.jpg';
import mains_crispy_skin_salmon from './img/menu/main/salmon_small.jpg';
import soups_gazpacho from './img/menu/salads/gazpacho_small.jpg';
import salad_seasonal from './img/menu/salads/salad_small.jpg';
import sides_puree from './img/menu/sides/puree_small.jpg';
import sides_mac_and_cheese from './img/menu/sides/mac_and_cheese_small.jpg';
import desserts_pudding from './img/menu/dessert/pudding_small.jpg';
import desserts_alaska from './img/menu/dessert/alaska_small.jpg';
import {getSizeOfContent} from './utils.js';

// Class with data of one position in menu
class MenuPosition {
   #name;          // Name of position 
   #price;         // Price of position 
   #image;         // Image to preview of position's content
   #description;   // Description of position
   #ingredients;   // List of ingredients
   #image_width;   // Width of image to show in pixels
   #image_height;  // Height of image to show in pixels

   constructor (name, price, image, image_width, image_height, description = '', ingredients = '') {
      this.#name = name;
      this.#price = price;
      this.#image = image;
      this.#image_width = image_width;
      this.#image_height = image_height;
      this.#description = description.length > 0 ? description : `Description of course '${name}'`;
      this.#ingredients = ingredients.length > 0 ? ingredients : `Ingredients of course '${name}'`;
   }

   get name () {
      return this.#name;
   }

   get price () {
      return this.#price;
   }

   get image () {
      return this.#image;
   }

   get image_width () {
      return this.#image_width;
   }

   get image_height () {
      return this.#image_height;
   }

   get description () {
      return this.#description;
   }

   get ingredients () {
      return this.#ingredients;
   }
};

// Class with functionjality of page 'Menu'
export class PageMenu extends CommonPage {
   #menu; // Cointainer with all positions in menu
   
   constructor () {
      super ();

      this.#menu = new Map ();

      // Positions of 'Snacks and starters'
      const snacks = [new MenuPosition ('Tuna Tartare', '27.00', snacks_tuna_tartar, 150, 200), 
                      new MenuPosition ('Shrimp Coctail', '24.00', snacks_shrimp_coctail, 200, 200)
      ];

      // Positions of 'Signature mains'
      const mains = [new MenuPosition ('Beef Wellington', '74.00', mains_beef_wellington, 150, 200),
                     new MenuPosition ('Crispy Skin Salmon', '42.00', mains_crispy_skin_salmon, 150, 200)
      ];

      // Positions of 'Soup & salads'
      const soups = [new MenuPosition ('Chilled Corn Gazpacho', '18.00', soups_gazpacho, 150, 200),
                     new MenuPosition ('Seasonal Salad', '10.00', salad_seasonal, 150, 200)
      ]

      // Positions of 'Sides'
      const sides = [new MenuPosition ('Butternut Squash Purée', '14.00', sides_puree, 150, 200),
                     new MenuPosition ('Backed Mac And Cheese', '14.00', sides_mac_and_cheese, 180, 200)
      ];

      // Positions of 'Dessert'
      const desserts = [new MenuPosition ('Sticky Toffee Pudding', '17.00', desserts_pudding, 150, 200), 
                        new MenuPosition ('Baked Alaska', '16.00', desserts_alaska, 200, 200)
      ]; 

      this.#menu.set ('Snacks and starters', snacks);
      this.#menu.set ('Signature mains', mains);
      this.#menu.set ('Soup & salads', soups);
      this.#menu.set ('Sides', sides);
      this.#menu.set ('Dessert', desserts);
   }

   // Draws curve on menu
   #drawCurve (pos_x, pos_y, context) {
      pos_y -= 350;
      context.quadraticCurveTo (pos_x + 50, pos_y, pos_x + 10, pos_y - 120);
      pos_y -= 500;
      context.quadraticCurveTo (pos_x - 70, pos_y + 150, pos_x - 50, pos_y + 50);
      context.quadraticCurveTo (pos_x - 30, 0, pos_x -10, 0);
   }

   // Draws white part of menu
   #drawWhitePart (obj, context) {
      const pos_x = obj.width / 3;
      let pos_y = obj.height;
      context.beginPath ();
      context.moveTo (pos_x, 0);
      context.lineTo (0, 0);
      context.lineTo (0, pos_y);
      context.lineTo (pos_x, pos_y);

      this.#drawCurve (pos_x, pos_y, context);

      context.fillStyle = '#e7e1d5';
      context.closePath ();
      context.fill ();
   }

   // Draws dark part of menu
   #drawDarkPart (obj, context) {
      const pos_x = obj.width / 3 + 10;
      let pos_y = obj.height;
      context.beginPath ();
      context.moveTo (pos_x, 0);
      context.lineTo (obj.width, 0);
      context.lineTo (obj.width, pos_y);
      context.lineTo (pos_x, pos_y);

      this.#drawCurve (pos_x, pos_y, context);

      context.fillStyle = '#332f2fff';
      context.fill ();

      context.closePath ();
   }

   // Fill eintire menu with gradient
   #fillGradient (obj, context) {
      const gradient = context.createLinearGradient (0, 0, 0, obj.height);
      gradient.addColorStop (0, '#9e5520');
      gradient.addColorStop (0.3, '#ffe99d');
      gradient.addColorStop (0.5, '#d18307');
      gradient.addColorStop (0.7, '#f8e8ac')
      gradient.addColorStop (1, '#bc761e');
      context.fillStyle = gradient;
      context.fillRect (0, 0, obj.width, obj.height);
   }

   // Append text 'Restaurant Menu' to white part of menu
   #appendRestaurantText (div) {
      const text1 = document.createElement ('div');
      text1.className = 'text_restaurant1';
      text1.innerText = 'Restaurant';
      div.appendChild (text1);

      const text2 = document.createElement ('div');
      text2.className = 'text_restaurant2';
      text2.innerText = 'Menu';
      div.appendChild (text2);
   }

   // Append name of section to menu's list
   #appendMenuSection (div, name) {
      const section = document.createElement ('div');
      section.className = 'menu_section';
      section.innerText = name;
      div.appendChild (section);
   }

   // Mouse is over some menu's position - show card with some details about it
   #onItemHover (ev) {
      // Get information about actual hovered position
      let position;
      for (const [section, positions] of this.#menu) {
         for (const pos of positions) {
            if (ev.target.innerText.includes (pos.name)) {
               position = pos;
               break;
            }
         }
      }

      // Info about actual position not font -> card won't shown
      if (position === undefined)
         return;

      // Calculate size of card to show
      let div_width = position.image_width + 302;
      let div_height = position.image_height + 4;

      const obj = getSizeOfContent ();

      // Calculate top position of card to show. If the card can't be entirely shown below of actual position of mouse's,
      // then shwo it above the cursors
      let top_pos = ev.layerY + 30;
      if (top_pos + div_height >= obj.width)
         top_pos = ev.layerY - div_height - 30;

      // Create empty card
      const content = document.createElement ('div');
      content.className = 'tooltyp_block';
      content.style.width = `${div_width}px`;
      content.style.height = `${div_height}px`;
      content.style.top = `${top_pos}px`;

      // Create black outline around of card's content
      div_width -= 2;
      div_height -= 2;
      const div = document.createElement ('div');
      div.style.width = `${div_width}px`;
      div.style.height = `${div_height}px`;
      div.style.border = '1px solid black';
      div.style.borderRadius = '2px';

      // Append preview image
      const img = document.createElement ('img');
      img.alt = position.name;
      img.src = position.image;
      img.width = position.image_width;
      img.height = position.image_height;

      // Create container for append other information about menu's position
      const desc = document.createElement ('div');
      desc.style.width = `${div_width - position.image_width}px`;
      desc.style.height = `${div_height - 2}px`;

      // Function to append a text with given style to card
      let append_text = (className, text) => {
         const elem = document.createElement ('p');
         elem.className = className;
         elem.innerText = text;
         desc.appendChild (elem);
      };

      // Fill card with text's content
      append_text ('desc_name', position.name);
      append_text ('desc_section', 'Description: ');
      append_text ('desc_text', position.description);
      append_text ('desc_section', 'Ingredients: ');
      append_text ('desc_text', position.ingredients);

      div.appendChild (img);
      div.appendChild (desc);
      content.appendChild (div);

      ev.target.appendChild (content);
   }

   // Callback to hide opened card with information about actual menu's position 
   #onItemLeave (ev) {
      document.querySelector ('.tooltyp_block').remove ();
   }

   // Append one position to actual section of menu's list
   #appendMenuPosition (div, position) {
      const text_position = document.createElement ('div');
      text_position.className = 'menu_position menu_item_name';
      text_position.innerText = position.name;
      text_position.addEventListener ('mouseenter', (ev) => { this.#onItemHover (ev); });
      text_position.addEventListener ('mouseleave', (ev) => { this.#onItemLeave (ev); });

      div.appendChild (text_position);

      const text_price = document.createElement ('div');
      text_price.className = 'menu_position menu_item_price';
      text_price.innerText = '$' + position.price;
      div.appendChild (text_price);
   }

   // Creates list with menu's sections and positions and append it to DOM
   #appendMenuList (obj, div) {
      // Calculate starting position of menu's list in page
      const pos_x = obj.width / 3 + 50;
      const width = obj.width - pos_x - 10;

      const menuList = document.createElement ('div');
      menuList.className = 'menu_list';
      menuList.style.left = `${pos_x}px`;
      menuList.style.width = `${width}px`;
      menuList.style.height = `${obj.height}px`;

      // Append sections and positions to menu's list
      this.#menu.forEach ((positions, section) => {
         this.#appendMenuSection (menuList, section);

         positions.forEach ((pos) => {
            this.#appendMenuPosition (menuList, pos);
         });
      });

      div.appendChild (menuList);
   }

   // Draw dots between names of menu's positions and their prices
   #appendDots () {
      const positions = document.querySelectorAll ('.menu_item_name');
      if (positions.length === 0)
         return;

      // Get properties of font, which used to draw a name of menu's position 
      const cssStyle = window.getComputedStyle (positions [0], null);
      const fontWeight = cssStyle.getPropertyValue ('font-weight') || 'normal';
      const fontSize = cssStyle.getPropertyValue ('font-size');
      const fontFamily = cssStyle.getPropertyValue ('font-family');

      // Create invisible canvas to calculate a width of some text in pixels
      const canvas = document.createElement ('canvas');
      const context = canvas.getContext ('2d');
      context.font = `${fontWeight} ${fontSize} ${fontFamily}`;
      
      // Maximal available width of div with position's name to fill with dots
      const maxWidth = positions [0].getBoundingClientRect ().width;
      
      // Add dots to text until the length of text exceeds maximal possible length.
      // Algorithm is ugly, dirty and inefficient, but still works.
      positions.forEach ((pos) => {
         let strDots = '';
         let strName = '';
         for (;; strDots += '.') {
            strName = `${pos.innerText} ${strDots + '.'}   `;
            if (context.measureText (strName).width >= maxWidth)
               break;
         }

         pos.innerText = `${pos.innerText} ${strDots}   `;
      });
   }

   // Main function to fill page with content
   createPageContent (hidden = true) {
      const content = document.querySelector ('#content');
      const div = this.create_page (this.page_id, hidden);
      div.style.filter = 'drop-shadow(3px 3px 6px black)';

      // Create canvas to draw menu
      const canvas = document.createElement ('canvas');
      const context = canvas.getContext ('2d');

      const obj = getSizeOfContent ();
      canvas.width = obj.width;
      canvas.height = obj.height;

      // Fill page with gradient to fill curve's shape
      this.#fillGradient (obj, context);

      // Paint white part of menu
      this.#drawWhitePart (obj, context, content);

      // Paint dark part of menu
      this.#drawDarkPart (obj, context, content);

      div.append (canvas);

      // Append text 'Restaurant Menu'
      this.#appendRestaurantText (div);

      // Append list with menu's positions
      this.#appendMenuList (obj, div);

      content.appendChild (div);

      // Draw dots between names of menu's positions and their prices
      this.#appendDots ();
   }

   get page_id () {
      return 'page_menu';
   }
}