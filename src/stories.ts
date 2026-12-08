export type Photo = { id: string; src: string; alt: string; caption: string; kind: string; author: string; license: string; licenseUrl: string; sourceUrl: string; changes: string };
import { educationStops, jssStops } from './nashvilleThemes';
export type AudioClip = {id:string;title:string;src:string;credit:string;sourceUrl:string;originalUrl?:string};
export type Stop = { collection?:string; number?:number; sourceRecordIds?:string[]; audio?:AudioClip[]; id: string; title: string; location: string; date: string; coordinates: [number, number]; text: string; readerNote: string; photos: Photo[]; details: {heading:string; text:string}[]; resources:{title:string;url:string}[] };
const content: Stop[] = [
  {
    "id": "church",
    "title": "A place to organize",
    "location": "First Baptist Church · historic site",
    "date": "1960 · organizing for change",
    "coordinates": [
      36.164112,
      -86.785593
    ],
    "text": "First Baptist Church, Capitol Hill, was a gathering place for Nashville’s sit-in movement. Students met at the former church site at 319 Eighth Avenue North (formerly Spruce Street), west of Capitol Hill, before walking together to downtown demonstrations. Organizing spaces like this helped turn shared convictions into disciplined collective action.",
    "readerNote": "The map marks the former church site at 319 Eighth Avenue North, now a parking area with a historical marker. The modern church photograph shows the congregation’s later building.",
    "photos": [
      {
        "id": "nash-smith",
        "src": "images/nashville/nash-smith.jpg",
        "alt": "Diane Nash and Kelly Miller Smith preparing a statement about lunch-counter desegregation, April 9, 1960.",
        "caption": "Diane Nash and Kelly Miller Smith preparing a statement about lunch-counter desegregation, April 9, 1960.",
        "kind": "Historical photograph",
        "author": "Gerald Holly, staff photographer for The Tennessean .",
        "license": "Public domain (US)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-US-not_renewed",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nash_and_Smith_Nashville_sit-ins_1960.jpg",
        "changes": "Displayed to fit; no content changes."
      },
      {
        "id": "church-present",
        "src": "images/nashville/church-present.jpg",
        "alt": "First Baptist Church, Capitol Hill, photographed in 2017. This is the congregation’s later building, not its 1960 organizing site.",
        "caption": "First Baptist Church, Capitol Hill, photographed in 2017. This is the congregation’s later building, not its 1960 organizing site.",
        "kind": "Modern view",
        "author": "Mx. Granger",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:First_Baptist_Church,_Capitol_Hill,_Nashville.jpg",
        "changes": "Displayed to fit; no content changes."
      }
    ],
    "details": [
      {
        "heading": "Preparing to act",
        "text": "Nonviolent action depended on preparation, trusted meeting places, and shared expectations. Consider the relationship between community institutions and political change."
      },
      {
        "heading": "A rule for collective action",
        "text": "Protesters were asked not to block entrances or aisles, and to refer information seekers politely to their leaders. These rules emphasized discipline and coordination."
      }
    ],
    "resources": [
      {
        "title": "First Baptist Church, Capitol Hill · Nashville Sites",
        "url": "https://nashvillesites.org/tours/civil-rights-sitins/first-baptist-church-capitol-hill"
      }
    ]
  },
  {
    "id": "rosa-parks",
    "title": "Memory in the street",
    "location": "Rosa L. Parks Avenue",
    "date": "Remembering the movement",
    "coordinates": [
      36.162969,
      -86.784839
    ],
    "text": "Street names help carry public memory into everyday life. Rosa L. Parks Boulevard invites us to connect Nashville’s landscape with the wider struggle against racial segregation—and to ask whose stories a city chooses to honor.",
    "readerNote": "The photographs show the boulevard in 2024, rather than a scene from the civil rights era.",
    "photos": [
      {
        "id": "rosa-parks-one",
        "src": "images/nashville/rosa-parks-one.jpg",
        "alt": "Rosa L. Parks Boulevard in downtown Nashville, May 2024.",
        "caption": "Rosa L. Parks Boulevard in downtown Nashville, May 2024.",
        "kind": "Modern view",
        "author": "Warren LeMay from Chicago, IL, United States",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rosa_L._Parks_Boulevard,_Nashville,_TN_(54384289216).jpg",
        "changes": "Displayed to fit; no content changes."
      },
      {
        "id": "rosa-parks-two",
        "src": "images/nashville/rosa-parks-two.jpg",
        "alt": "Another view along Rosa L. Parks Boulevard, May 2024.",
        "caption": "Another view along Rosa L. Parks Boulevard, May 2024.",
        "kind": "Modern view",
        "author": "Warren LeMay from Chicago, IL, United States",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rosa_L._Parks_Boulevard,_Nashville,_TN_(54384668180).jpg",
        "changes": "Displayed to fit; no content changes."
      }
    ],
    "details": [
      {
        "heading": "Reading the landscape",
        "text": "A street name is a public choice about memory. What can it tell us about the people and events a community wants to remember?"
      },
      {
        "heading": "Past and present",
        "text": "Compare the modern street photographs with the places in the rest of the story. How does a familiar city look different when you know its history?"
      }
    ],
    "resources": [
      {
        "title": "Nashville civil rights sites",
        "url": "https://nashvillesites.org/tours/civil-rights-sitins"
      }
    ]
  },
  {
    "id": "library",
    "title": "Reading the city’s history",
    "location": "Church Street · Nashville Public Library",
    "date": "History and remembrance",
    "coordinates": [
      36.162357,
      -86.782202
    ],
    "text": "Nashville Public Library’s Civil Rights Room brings together photographs, oral histories, and accounts of the city’s struggle against segregation. Its symbolic lunch counter and the protesters’ rules of conduct invite visitors to consider the preparation and courage behind nonviolent action.",
    "readerNote": "The photographs show the modern library. Its Civil Rights Room overlooks Church Street and Seventh Avenue North, where lunch-counter protests took place.",
    "photos": [
      {
        "id": "library-front",
        "src": "images/nashville/library-front.jpg",
        "alt": "Main branch of the Nashville Public Library on Church Street, photographed in 2017.",
        "caption": "Main branch of the Nashville Public Library on Church Street, photographed in 2017.",
        "kind": "Modern view",
        "author": "Mx. Granger",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nashville_Public_Library_main_branch.jpg",
        "changes": "Displayed to fit; no content changes."
      },
      {
        "id": "library-2023",
        "src": "images/nashville/library-2023.jpg",
        "alt": "Interior of the Nashville Public Library, October 2023.",
        "caption": "Interior of the Nashville Public Library, October 2023.",
        "kind": "Modern view",
        "author": "Antony-22",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nashville_Public_Library_2023a.jpg",
        "changes": "Displayed to fit; no content changes."
      }
    ],
    "details": [
      {
        "heading": "The Civil Rights Room",
        "text": "The library preserves primary sources and first-hand accounts of Nashville’s civil rights movement. Its displays include a symbolic lunch counter, the Ten Rules of Conduct, and a timeline of events."
      },
      {
        "heading": "Questions for a visit",
        "text": "What can an oral history communicate that a photograph cannot? What details in an image might lead you to ask a new question?"
      }
    ],
    "resources": [
      {
        "title": "Civil Rights Room · Nashville Public Library",
        "url": "https://library.nashville.gov/research/civil-rights-room"
      }
    ]
  },
  {
    "id": "cross-keys",
    "title": "Stories at the lunch counter",
    "location": "Cross Keys Restaurant · former site",
    "date": "1960s · downtown desegregation",
    "coordinates": [
      36.16337,
      -86.781992
    ],
    "text": "The struggle for equal treatment extended beyond lunch counters to restaurants and hotels. Cross Keys Restaurant stood on Sixth Avenue near the Hermitage Hotel, part of this downtown landscape of protest. Demonstrators challenged businesses that benefited from Black labor while denying Black customers equal access.",
    "readerNote": "These photographs show the broader downtown setting, not Cross Keys Restaurant itself.",
    "photos": [
      {
        "id": "hermitage",
        "src": "images/nashville/hermitage.jpg",
        "alt": "The Hermitage Hotel in 2013: a downtown setting connected to protests against segregated hotels and restaurants. Not a photograph of Cross Keys Restaurant.",
        "caption": "The Hermitage Hotel in 2013: a downtown setting connected to protests against segregated hotels and restaurants. Not a photograph of Cross Keys Restaurant.",
        "kind": "Context photograph",
        "author": "Adam Jones from Kelowna, BC, Canada",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Facade_of_Hermitage_Hotel_-_Nashville_-_Tennessee_-_USA_(10234071866).jpg",
        "changes": "Displayed to fit; no content changes."
      },
      {
        "id": "rosa-parks-two",
        "src": "images/nashville/rosa-parks-two.jpg",
        "alt": "Downtown Nashville streetscape, May 2024. Shown for the surrounding city context.",
        "caption": "Downtown Nashville streetscape, May 2024. Shown for the surrounding city context.",
        "kind": "Context photograph",
        "author": "Warren LeMay from Chicago, IL, United States",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rosa_L._Parks_Boulevard,_Nashville,_TN_(54384668180).jpg",
        "changes": "Displayed to fit; no content changes."
      }
    ],
    "details": [
      {
        "heading": "Beyond the lunch counter",
        "text": "Restaurant and hotel protests connected everyday access to wider questions of employment, dignity, and citizenship."
      },
      {
        "heading": "Remaining courteous",
        "text": "The conduct rules asked participants to remain friendly and courteous. Think about the work required to maintain that discipline while confronting exclusion."
      }
    ],
    "resources": [
      {
        "title": "Hermitage Hotel and Cross Keys Restaurant · Nashville Sites",
        "url": "https://nashvillesites.org/tours/civil-rights-sitins/hermitage-hotel-and-cross-keys-restaurant"
      }
    ]
  },
  {
    "id": "fifth-avenue",
    "title": "Taking a seat for equality",
    "location": "Fifth Avenue · downtown lunch counters",
    "date": "1960 · the sit-in campaign",
    "coordinates": [
      36.163812,
      -86.780665
    ],
    "text": "Black customers could purchase goods in downtown department stores while being refused service at their lunch counters. Students challenged this inequality through organized sit-ins. Woolworth, McClellan’s, Kress, Harvey’s, Cain-Sloan, and Walgreens became part of the story of Nashville’s movement for desegregation.",
    "readerNote": "This stop groups several downtown businesses. The historic Walgreens photograph dates to March 25, 1960; the Woolworth views were taken in 2021 and 2024.",
    "photos": [
      {
        "id": "rodney-powell",
        "src": "images/nashville/rodney-powell.jpg",
        "alt": "Rodney Powell speaking with sit-in participants at Walgreens in Nashville, March 25, 1960.",
        "caption": "Rodney Powell speaking with sit-in participants at Walgreens in Nashville, March 25, 1960.",
        "kind": "Historical photograph",
        "author": "James Garvin \"Jimmy\" Ellis (1921–1982), staff photographer for The Tennessean",
        "license": "Public domain (US)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-US-not_renewed",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Rodney_Powell_Nashville_sit-ins_1960.jpg",
        "changes": "Displayed to fit; no content changes."
      },
      {
        "id": "woolworth",
        "src": "images/nashville/woolworth.jpg",
        "alt": "The former Woolworth building on Fifth Avenue, photographed in May 2024.",
        "caption": "The former Woolworth building on Fifth Avenue, photographed in May 2024.",
        "kind": "Modern view",
        "author": "Warren LeMay from Chicago, IL, United States",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Woolworth_Building,_5th_Avenue,_Nashville,_TN_(54385243119).jpg",
        "changes": "Displayed to fit; no content changes."
      },
      {
        "id": "woolworth-2021",
        "src": "images/nashville/woolworth-2021.jpg",
        "alt": "The Woolworth building on Fifth Avenue, January 2021.",
        "caption": "The Woolworth building on Fifth Avenue, January 2021.",
        "kind": "Modern view",
        "author": "Wikilibrarian10",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Woolworth_on_5th_Nashville.jpg",
        "changes": "Displayed to fit; no content changes."
      }
    ],
    "details": [
      {
        "heading": "Woolworth, McClellan’s, and Kress",
        "text": "Fifth Avenue businesses became sites where students challenged segregated service through their presence at lunch counters."
      },
      {
        "heading": "Harvey’s and Cain-Sloan",
        "text": "The department-store setting exposed a contradiction: Black shoppers were welcome to spend money, but denied equal access to dining and other facilities."
      },
      {
        "heading": "Walgreens",
        "text": "The March 25, 1960 photograph shows Rodney Powell speaking with other participants. Notice the closed-fountain sign and the different ways people occupy the space."
      },
      {
        "heading": "Discipline under pressure",
        "text": "Protesters’ conduct rules called for restraint, facing the counter, and reporting serious incidents. What do these instructions reveal about the risks they anticipated?"
      }
    ],
    "resources": [
      {
        "title": "Woolworth, McLellans, and Kress · Nashville Sites",
        "url": "https://nashvillesites.org/tours/civil-rights-sitins/woolworth-mclellans-and-kress"
      }
    ]
  },
  {
    "id": "courthouse",
    "title": "A march meets the mayor",
    "location": "Davidson County Courthouse",
    "date": "April 19, 1960 · the Silent March",
    "coordinates": [
      36.167073,
      -86.778469
    ],
    "text": "After the bombing of civil rights attorney Z. Alexander Looby’s home, thousands of demonstrators marched silently to the courthouse. There, student leaders confronted Mayor Ben West about segregation. Diane Nash’s direct questions helped bring the city’s unequal treatment of Black residents into the public record.",
    "readerNote": "The bombing is part of the story told at this stop; this pin does not mark Looby’s home. The courthouse photographs show the place in different periods, not the confrontation itself.",
    "photos": [
      {
        "id": "courthouse",
        "src": "images/nashville/courthouse.jpg",
        "alt": "Davidson County Courthouse and Nashville City Hall, May 2024.",
        "caption": "Davidson County Courthouse and Nashville City Hall, May 2024.",
        "kind": "Modern view",
        "author": "Warren LeMay from Chicago, IL, United States",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Davidson_County_Courthouse_and_Nashville_City_Hall,_Public_Square,_Nashville,_TN_(54385292138).jpg",
        "changes": "Displayed to fit; no content changes."
      },
      {
        "id": "courthouse-postcard",
        "src": "images/nashville/courthouse-postcard.jpg",
        "alt": "Historic postcard of the courthouse and city hall, circa 1930–1945. This predates the 1960 march.",
        "caption": "Historic postcard of the courthouse and city hall, circa 1930–1945. This predates the 1960 march.",
        "kind": "Historic postcard",
        "author": "Pub. by Southern Latex Co., Nashville, Tenn. \"Tichnor Quality Views,\" Reg. U. S. Pat. Off. Made Only by Tichnor Bros., Inc., Boston, Mass.",
        "license": "Public domain (US)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-US-not_renewed",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Davidson_County_Court_House_and_City_Hall,_Nashville,_Tenn_(74040).jpg",
        "changes": "Displayed to fit; no content changes."
      },
      {
        "id": "nash-smith",
        "src": "images/nashville/nash-smith.jpg",
        "alt": "Diane Nash and Kelly Miller Smith, April 9, 1960: leaders in the Nashville desegregation campaign. This is not a photograph of the courthouse confrontation.",
        "caption": "Diane Nash and Kelly Miller Smith, April 9, 1960: leaders in the Nashville desegregation campaign. This is not a photograph of the courthouse confrontation.",
        "kind": "Historical context",
        "author": "Gerald Holly, staff photographer for The Tennessean .",
        "license": "Public domain (US)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-US-not_renewed",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nash_and_Smith_Nashville_sit-ins_1960.jpg",
        "changes": "Displayed to fit; no content changes."
      }
    ],
    "details": [
      {
        "heading": "The Silent March",
        "text": "The courthouse became a place where a silent procession turned into a direct public challenge to the mayor."
      },
      {
        "heading": "A question of responsibility",
        "text": "The confrontation raised a question that extended beyond individual businesses: what responsibility did city leaders have to confront segregation?"
      }
    ],
    "resources": [
      {
        "title": "Nashville Civil Rights Collection",
        "url": "https://library.nashville.gov/research/civil-rights-room"
      }
    ]
  },
  {
    "id": "jail",
    "title": "Solidarity behind bars",
    "location": "Historic jail · behind the courthouse",
    "date": "1960 · solidarity behind bars",
    "coordinates": [
      36.167381,
      -86.778676
    ],
    "text": "Arrest did not end the students’ commitment to nonviolent action. In an oral-history account, Candie Carawan recalls protesters separated into segregated cells, yet connected by singing. Music helped sustain solidarity when walls and unequal treatment tried to divide them.",
    "readerNote": "The photographs show the courthouse setting, not detention cells or the arrests. This stop focuses on the protesters’ experiences after arrest.",
    "photos": [
      {
        "id": "courthouse-second",
        "src": "images/nashville/courthouse-second.jpg",
        "alt": "Exterior of the courthouse and city hall, May 2024. Shown as setting for this story, not as a photograph of historic jail cells.",
        "caption": "Exterior of the courthouse and city hall, May 2024. Shown as setting for this story, not as a photograph of historic jail cells.",
        "kind": "Context photograph",
        "author": "Warren LeMay from Chicago, IL, United States",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Davidson_County_Courthouse_and_Nashville_City_Hall,_Public_Square,_Nashville,_TN_(54385435100).jpg",
        "changes": "Displayed to fit; no content changes."
      },
      {
        "id": "courthouse-postcard",
        "src": "images/nashville/courthouse-postcard.jpg",
        "alt": "The courthouse in a circa 1930–1945 postcard, shown as historical setting rather than an image of the arrests.",
        "caption": "The courthouse in a circa 1930–1945 postcard, shown as historical setting rather than an image of the arrests.",
        "kind": "Historic postcard",
        "author": "Pub. by Southern Latex Co., Nashville, Tenn. \"Tichnor Quality Views,\" Reg. U. S. Pat. Off. Made Only by Tichnor Bros., Inc., Boston, Mass.",
        "license": "Public domain (US)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-US-not_renewed",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Davidson_County_Court_House_and_City_Hall,_Nashville,_Tenn_(74040).jpg",
        "changes": "Displayed to fit; no content changes."
      }
    ],
    "details": [
      {
        "heading": "Connected by song",
        "text": "Carawan’s account describes protesters in separate cells who could hear one another singing. Music became a way to contribute, respond, and remain connected."
      },
      {
        "heading": "Reflect on the story",
        "text": "Return to the library’s Civil Rights Room, or revisit the photographs in this story. Which places changed your understanding of the movement?"
      }
    ],
    "resources": [
      {
        "title": "Civil Rights Collection and oral histories · Nashville Public Library",
        "url": "https://library.nashville.gov/research/civil-rights-room"
      }
    ]
  }
];
export const stops: Stop[] = content.map(stop=>({...stop,photos:stop.photos.map(photo=>({...photo,src:import.meta.env.BASE_URL+photo.src+'?v='+__APP_VERSION__}))}));


export const allStops:Stop[]=[...stops,...[...educationStops,...jssStops].map(stop=>({...stop,photos:stop.photos.map(photo=>({...photo,src:import.meta.env.BASE_URL+photo.src+'?v='+__APP_VERSION__}))}))].map(stop=>({...stop,audio:stop.audio?.map(clip=>({...clip,src:import.meta.env.BASE_URL+clip.src+'?v='+__APP_VERSION__}))}));
