import gordonRamsay from './img/gordon.jpg';
import { CommonPage } from './page.js';
import { getSizeOfContent } from './utils.js';

// Class with information about opening hours
class OpenTime {
   #weekday; // Name of weekday
   #time;    // Opening time (i.e. '11.00 - 21:00')

   constructor (weekday, from, to) {
      this.#weekday = weekday.toUpperCase ();
      this.#time = `${from} - ${to}`;
   }

   get weekday () {
      return this.#weekday;
   }

   get time () {
      return this.#time;
   }
};

// Class with functionality of page 'About'
export class PageAbout extends CommonPage {
   #open_times;          // List of opening hours   
   #chief_name;          // Name of chief
   #info_about_chief;    // Some info about chief
   #restaurant_name;     // Name of restaurant
   #restaurant_city;     // Name of city with restaurant
   #restaurant_location; // Full address of restaurant
   #restaurant_tel;      // Number of telephone to contact with restaurant's service team
   #restaurant_email;    // E-Mail to contact with restaurant's service team
   
   constructor () {
      super ();

      // Fill list of openings hours
      this.#open_times = [new OpenTime ('mon', '11:00', '21:00'), 
                          new OpenTime ('tue', '11:00', '21:00'),
                          new OpenTime ('wed', '11:00', '21:00'),
                          new OpenTime ('thu', '11:00', '21:00'),
                          new OpenTime ('fri', '11:00', '22:00'),
                          new OpenTime ('sat', '11:00', '22:00'),
                          new OpenTime ('sun', '11:00', '21:00')
      ];

      this.#chief_name = 'Gordon Ramsay';

      this.#info_about_chief = 
      `Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, 
      sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. 
      Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. 
      At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.`;

      this.#restaurant_name = "RAMSAY'S KITCHEN";
      this.#restaurant_city = 'Some City';
      this.#restaurant_location = `123 Some Avenue, ${this.#restaurant_city}, Some State, 12345, United States`;
      this.#restaurant_tel = '111-222-3344';
      this.#restaurant_email = 'gordon.ramsay_realmail@somesite.com';
   }

   // Main function to fill a page with content
   createPageContent (hidden = true) {
      // Create new blank page
      const content = document.querySelector ('#content');
      const div = this.create_page (this.page_id, hidden);
      div.style.backgroundColor = '#454952';
      div.style.filter = 'drop-shadow(3px 3px 6px #454952)';

      // The page will be on two parts divided: top part with image of chief an some info and bottom part
      // with opening hours and info about restaurant's location and restaurant's contacts.
      
      // Create top page
      const page_top = document.createElement ('div');
      page_top.style.display = 'flex';

      // Part of page, which will be occupied by the chef's image in percent
      let cf_w = 45.1146;
      let cf_h = 51.0045;

      // Calculate size of image with respect to actual size of a page
      const obj = getSizeOfContent ();
      const image_width = Math.floor (obj.width * cf_w / 100.0);
      const image_height = Math.floor (obj.height * cf_h / 100.0);

      // Create container for chief's image
      const img_container = document.createElement ('div');
      img_container.style.border = '1px solid #c7c6c6ff';
      img_container.style.padding = '5px';
      img_container.style.margin = '5px';
      img_container.style.width = `${image_width + 10}px`;
      img_container.style.height = `${image_height + 10}px`;
      
      // Append image to container
      const img = document.createElement ('img');
      img.alt = this.#chief_name
      img.width = image_width;
      img.height = image_height;
      img.src = gordonRamsay;
      img_container.appendChild (img);
      page_top.appendChild (img_container);

      // Create container to hold info about chief
      const text_container = document.createElement ('div');
      text_container.style.padding = '5px 20px 0 15px';

      // Append chief's name
      const name = document.createElement ('p');
      name.style.color = 'white';
      name.style.fontSize = '20px';
      name.style.fontWeight = 'bold';
      name.style.textAlign = 'center';
      name.style.marginTop = '15px';
      name.style.marginBottom = '20px';
      name.innerText = this.#chief_name
      text_container.appendChild (name);

      // Append some info about chief
      const text_chiefs_info = document.createElement ('p');
      text_chiefs_info.innerText = this.#info_about_chief;
      text_chiefs_info.style.color = 'white';
      text_container.appendChild (text_chiefs_info);

      page_top.appendChild (text_container);

      div.appendChild (page_top);

      // Create page with contacts of restaurant and with info about opening hours
      const page_bottom = document.createElement ('div');
      page_bottom.style.margin = '0 40px 0 40px';
      page_bottom.style.borderTop = '1px solid #c7c6c6ff';
      page_bottom.style.display = 'flex';
      page_bottom.style.position = 'fixed';
      page_bottom.style.flex = '1';
      page_bottom.style.justifyContent = 'space-between';
      page_bottom.style.bottom = '5px';
      page_bottom.style.width = `${obj.width - 80}px`;

      // Size of left's page in percents with respect to size of actual page
      cf_w = 57.7385;

      // Create page with restaurants location and contacts
      const page_left = document.createElement ('div');
      page_left.style.width = `${obj.width  * cf_w / 100.0}px`;

      // Append rectangle with restaurant's name
      const text_name = document.createElement ('p');
      text_name.style.fontSize = '19px';
      text_name.style.color = 'black';
      text_name.style.backgroundColor = '#c7c6c6ff';
      text_name.style.marginTop = '30px';
      text_name.style.padding = '5px 10px 5px 10px';
      text_name.style.width = 'fit-content';

      text_name.innerText = this.#restaurant_name;
      page_left.appendChild (text_name);

      // Append name of restaurant's city
      const text_city = document.createElement ('p');
      text_city.style.fontSize = '40px';
      text_city.style.color = 'white';
      text_city.style.marginTop = '20px';
      text_city.innerText = this.#restaurant_city;
      page_left.appendChild (text_city);

      // Append location of restaurants
      const text_loc = document.createElement ('p');
      text_loc.style.fontSize = '16px';
      text_loc.style.color = 'white';
      text_loc.style.marginTop = '30px';
      text_loc.innerText = 'Location: ' + this.#restaurant_location;
      page_left.appendChild (text_loc);

      // Append number of restaurant's phone
      const text_phone = document.createElement ('p');
      text_phone.style.fontSize = '16px';
      text_phone.style.marginTop = '10px';
      text_phone.style.color = 'white';
      text_phone.innerText = 'Tel.: ' + this.#restaurant_tel;
      page_left.appendChild (text_phone);

      // Append restaurant's e-mail
      const text_mail = document.createElement ('p');
      text_mail.style.fontSize = '16px';
      text_mail.style.marginTop = '10px';
      text_mail.style.color = 'white';
      text_mail.innerText = 'E-Mail: ' + this.#restaurant_email;
      page_left.appendChild (text_mail);

      page_bottom.appendChild (page_left);

      // Create right's part of page with info about opening hours
      const page_right = document.createElement ('div');

      // Append label 'Opening hours'
      const text_op_hours = document.createElement ('p');
      text_op_hours.style.fontSize = '23px';
      text_op_hours.style.marginTop = '30px'
      text_op_hours.style.color = '#ebdbc2';
      text_op_hours.innerText = 'Opening Hours';

      page_right.appendChild (text_op_hours);

      // Container with opening hours
      const times = document.createElement ('div');
      times.style.display = 'grid';
      times.style.gridTemplateColumns = '80px 1fr';
      times.style.marginTop = '30px';
      times.style.rowGap = '10px';
      
      // Append opening hours
      for (const tm of this.#open_times) {
         const weekday = document.createElement ('div');
         weekday.style.color = 'white';
         weekday.innerText = tm.weekday;
         times.appendChild (weekday);

         const hours = document.createElement ('div');
         hours.style.color = 'white';
         hours.innerText = tm.time;
         times.appendChild (hours);
      }

      page_right.appendChild (times);

      page_bottom.appendChild (page_right);

      div.appendChild (page_bottom);

      content.appendChild (div);
   }

   get page_id () {
      return 'page_about';
   }
}