// Funktion to get a size of each page in pixels ('Home', 'Menu', 'About')
export function getSizeOfContent () {
   const rc = document.querySelector ('#content').getBoundingClientRect ();
   return {x: rc.x, y: rc.y, width: Math.floor (rc.width) - 5, height: Math.floor (rc.height) - 5};
}

// Funktion to get a size and position of semi transparent part in a middle of page 'Home'
export function getPosOfImageInPage () {
   // Get size of background's image in pixel
   const img = document.querySelector ('body > img');
   const orig_width  = parseFloat (img.dataset.origWidth);
   const orig_height = parseFloat (img.dataset.origHeight);

   // Get size of content's page in pixel
   const obj = getSizeOfContent ();

   // Calculate coefficients to transform coordinates in page in coordinaten in source image
   const cf_w = orig_width / window.innerWidth;
   const cf_h = orig_height / window.innerHeight;

   // Convert coordinates in page's plane to coordinates in plane of source image
   const src_pos_x  = Math.round (obj.x * cf_w);
   const src_pos_y  = Math.round (obj.y * cf_h);
   const src_width  = Math.round (obj.width * cf_w);
   const src_height = Math.round (obj.height * cf_h);

   return {src_pos_x, src_pos_y, src_width, src_height, dst_width: obj.width, dst_height: obj.height};
}
