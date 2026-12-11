/* =====================================================================
   SITE DATA  -  the one file to edit when you add, remove, or reorder projects.

   What this file controls (everywhere on the site, automatically):
     - the project tiles on the home page
     - the three dropdown menus in the top bar
     - the "Next:" button at the bottom of each project page
     - the contact buttons in the footer

   Rules for editing (this is JavaScript, so it is picky about punctuation):
     - Keep every  ' '  quote mark and every comma exactly as in the examples.
     - Each project is one block between  { }  and ends with a comma after the }.
     - If a page ever looks broken after an edit, a missing comma or quote here
       is almost always the cause. Press F12 in your browser to see the message.

   Full instructions: open  _update-guide/HOW-TO-UPDATE.md
   ===================================================================== */

window.SITE = {

  /* ---------- Footer buttons (shown at the bottom of every page) ----------
     label : the text on the button
     href  : where it goes. A file in the main folder (like the resume) is just its name.
     Links that start with http open in a new tab automatically. */
  links: [
    { label: 'Email Me',        href: 'mailto:jacobydsgn@gmail.com' },
    { label: 'My Resume',       href: 'Alyssa_Jacoby_Resume.pdf' },
    { label: 'LinkedIn',        href: 'https://www.linkedin.com/in/alyssajacoby/' },
    { label: 'Handshake',       href: 'https://app.joinhandshake.com/profiles/n8m8ud' },
    { label: 'Teamwork Online', href: 'https://www.teamworkonline.com/business_cards/f2cfbeacdad5f1b8' }
  ],

  /* ---------- "Contact Me" button in the top bar ----------
     It scrolls to the footer buttons at the bottom of the page.
     Change the words, or set it to '' (two quote marks) to remove the button. */
  contactLabel: 'Contact Me',

  /* ---------- Dropdown menus in the top bar, left to right ----------
     id    : a short code name that projects use below (no spaces)
     label : what visitors see
     A dropdown with no projects in it hides itself. */
  menus: [
    { id: 'sports',   label: 'Sports' },
    { id: 'branding', label: 'Branding' },
    { id: 'social',   label: 'Social Media' }
  ],

  /* ---------- Projects ----------
     The ORDER here is the order of the home-page tiles, the dropdown lists, and the "Next" buttons.
     To reorder, cut a whole { ... } block and paste it somewhere else in the list.

     page     : the file name in the projects folder, without .html   (projects/blender-inc.html -> 'blender-inc')
     show     : true = visible on the site.  false = hidden everywhere (the page file is kept, just not linked)
     title    : big name on the home-page tile
     type     : small line under the name on the tile
     image    : the tile picture, a square image works best (path starts inside the main folder)
     imageAlt : a short description of the tile picture, for screen readers
     menuName : the name shown in the dropdowns and on the "Next:" button
     menus    : which dropdowns list it, using the ids above. Use [] to list it in none.            */
  projects: [
    {
      page: 'mr-pickleball',
      show: true,
      title: 'Mr. Pickleball',
      type: 'Senior Capstone Project',
      image: 'images/mr-pickleball.webp',
      imageAlt: 'Mr. Pickleball logo with a winking pickleball mascot',
      menuName: 'Mr. Pickleball',
      menus: ['branding']
    },
    {
      page: 'blender-inc',
      show: true,
      title: 'Blender Inc',
      type: 'Graphic Design Internship',
      image: 'images/blender.webp',
      imageAlt: 'Blender Inc. logo on a green squiggle pattern',
      menuName: 'Blender Inc Internship',
      menus: ['branding', 'social']
    },
    {
      page: 'pittsburgh-sports-league',
      show: true,
      title: 'Pittsburgh Sports League',
      type: '25th Anniversary Logo',
      image: 'images/psl.webp',
      imageAlt: 'Pittsburgh Sports League 25th anniversary logo with a suspension bridge',
      menuName: 'Pittsburgh Sports League Logo',
      menus: ['sports', 'branding']
    },
    {
      page: 'pitt-football',
      show: true,
      title: 'Pitt Football',
      type: 'Mock Design Deck',
      image: 'images/pitt-football.webp',
      imageAlt: 'Pitt Football 2025-2026 season art direction deck cover',
      menuName: 'Pitt Football Design Deck',
      menus: ['sports']
    },
    {
      page: 'pitt-broadcasting-club',
      show: true,
      title: 'Pitt Broadcasting Club',
      type: 'Logo Redesign',
      image: 'images/pbc.webp',
      imageAlt: 'Pitt Broadcasting Club logo redesign with a panther above the letters PBC',
      menuName: 'Pitt Broadcasting Club Logo',
      menus: ['branding']
    },
    {
      page: 'pitt-basketball',
      show: true,
      title: 'Pitt Basketball',
      type: 'Mock Social Media Post',
      image: 'images/pitt-basketball.webp',
      imageAlt: 'Pitt Basketball social post with halftone players and the Cathedral of Learning',
      menuName: 'Pitt Basketball Social Post',
      menus: ['sports', 'social']
    }
  ]
};
