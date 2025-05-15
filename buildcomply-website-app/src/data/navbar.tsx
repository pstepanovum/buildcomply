// @/src/data/menuData.ts

const MenuList = {
  "menuData": {
    "logoLight": "/logo/logo-dark.png",
    "logoDark": "/logo/logo-light.png",
    "btnLlink": "/request-demo",
    "menuContent": [
      {
        "id": 1,
        "title": "Home",
        "path": "/",
        "newTab": false
      },
      {
        "id": 2,
        "title": "Permits",
        "submenu": [
          {
            "id": 2.1,
            "title": "Electrical",
            "path": "/permits/electrical",
            "newTab": false
          },
          {
            "id": 2.2,
            "title": "Building",
            "path": "/permits/building",
            "newTab": false
          },
          {
            "id": 2.3,
            "title": "Zoning",
            "path": "/permits/zoning",
            "newTab": false
          },
          {
            "id": 2.4,
            "title": "Expediting",
            "path": "/permits/expediting",
            "newTab": false
          }
        ]
      },
      {
        "id": 3,
        "title": "Services",
        "megaMenu": true,
        "imageLight": "/images/navbar.png",
        "imageDark": "/images/navbar-dark.png",
        "submenu": [
          {
            "id": 3.1,
            "title": "AI Analysis",
            "path": "/services/ai-analysis",
            "newTab": false
          },
          {
            "id": 3.2,
            "title": "Deepblocks",
            "path": "/services/deepblocks",
            "newTab": false
          },
          {
            "id": 3.3,
            "title": "Tracking",
            "path": "/services/tracking",
            "newTab": false
          },
          {
            "id": 3.4,
            "title": "Processing",
            "path": "/services/processing",
            "newTab": false
          },
          {
            "id": 3.5,
            "title": "Compliance",
            "path": "/services/compliance",
            "newTab": false
          },
          {
            "id": 3.6,
            "title": "Projects",
            "path": "/services/projects",
            "newTab": false
          }
        ]
      },
      {
        "id": 4,
        "title": "Resources",
        "submenu": [
          {
            "id": 4.1,
            "title": "Codes",
            "path": "/resources/codes",
            "newTab": false
          },
          {
            "id": 4.2,
            "title": "FAQs",
            "path": "/resources/faqs",
            "newTab": false
          },
          {
            "id": 4.3,
            "title": "Success",
            "path": "/resources/success",
            "newTab": false
          },
          {
            "id": 4.4,
            "title": "Templates",
            "path": "/resources/templates",
            "newTab": false
          }
        ]
      },
      {
        "id": 5,
        "title": "Pricing",
        "path": "/price",
        "newTab": false
      },
      {
        "id": 6,
        "title": "About",
        "submenu": [
          {
            "id": 6.1,
            "title": "Our Story",
            "path": "/about",
            "newTab": false
          },
          {
            "id": 6.2,
            "title": "Team",
            "path": "/about/team",
            "newTab": false
          },
          {
            "id": 6.3,
            "title": "Contact",
            "path": "/contact",
            "newTab": false
          }
        ]
      }
    ]
  }
};

export default MenuList;