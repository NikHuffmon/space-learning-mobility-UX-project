export default function About() {
  return <main id="main" className="page about">
    <span className="eyebrow">ABOUT SLaMLab</span>
    <h1>Space, Learning,<br/>and Mobility Stories</h1>
    <h2 className="lab-heading">The <em>S</em>pace, <em>L</em>earning &amp; <em>M</em>obility Laboratory <span>at Vanderbilt University</span></h2>
    <p className="intro">Welcome to the SLaMLab at Vanderbilt University. This site is dedicated to a collection of materials used and built during research with Vanderbilt students, local schools, and a grassroots museum community partner dedicated to preserving local music history in a historically Black community in North Nashville. Our hope is that this collection of digital spatial stories (DSSLs) and the activities generated to facilitate learning with DSSLs can continue to be used for learning in the years to come.</p>
    <section id="storylines" className="about-section reconstruction-note">
      <span className="eyebrow">ABOUT THESE STORYLINES</span><h2>Revisiting the original stories</h2>
      <p>These maps are recreated approximations of Digital Spatial Storylines developed by participants, learners, and researchers through <em>Blues 2.0</em>, an NSF-funded project conducted between 2014 and 2020. They bring the original work into a new format for continued exploration and learning.</p>
      <p>The maps combine selected material into shared themes and places rather than reproducing every original storyline exactly. Some photographs provide present-day views or historical context; captions explain what each image shows.</p>
    </section>
    <section className="about-section">
      <h2>Space, mobility, and learning</h2>
      <p>The SLaMLab engages faculty and graduate students in design studies of how physical and virtual spaces can better support learning. Members collaborate on research projects, design experimental teaching, and write about relations between space, mobility, and learning.</p>
      <p>An example of this work is <em>“Back in the Day” on Nashville’s Historic Jefferson Street</em> with Lorenzo Washington and Jesse Boyce of Jefferson Street Sound. Explore the personal stories through <a href="https://lab.vanderbilt.edu/slamstories/story-making/a-walk-down-jefferson-street-with-jesse-boyce-and-lorenzo-washington-2015/" target="_blank" rel="noopener noreferrer">Jesse &amp; Lorenzo on the original SLAM Stories site</a>.</p>
      <figure className="lab-figure"><a href="https://lab.vanderbilt.edu/slamstories/wp-content/uploads/sites/227/2018/12/interactiveGraphic.png" target="_blank" rel="noopener noreferrer"><img src="https://lab.vanderbilt.edu/slamstories/wp-content/uploads/sites/227/2018/12/interactiveGraphic.png" alt="Interactive graphic from SLaMLab’s Space, Learning, and Mobility Stories project" loading="lazy" onError={e=>{e.currentTarget.style.display='none';}}/></a><figcaption><a href="https://lab.vanderbilt.edu/slamstories/wp-content/uploads/sites/227/2018/12/interactiveGraphic.png" target="_blank" rel="noopener noreferrer">View the SLaMLab interactive graphic ↗</a><span>Source: Space, Learning, and Mobility Stories, Vanderbilt University.</span></figcaption></figure>
    </section>
    <section className="about-section">
      <h2>Project investigators</h2>
      <p>The original project introduction credits the following investigators. Affiliations below reflect that introduction.</p>
      <ul className="investigators">
        <li><a href="https://peabody.vanderbilt.edu/bio/?pid=rogers-hall" target="_blank" rel="noopener noreferrer">Professor Rogers Hall</a><span>Vanderbilt’s Peabody School of Education</span></li>
        <li><a href="https://peabody.vanderbilt.edu/bio/?pid=andrew-hostetler" target="_blank" rel="noopener noreferrer">Professor Andy Hostetler</a><span>Vanderbilt’s Peabody School of Education</span></li>
        <li><a href="https://business.vanderbilt.edu/bio/david-owens" target="_blank" rel="noopener noreferrer">Professor David A. Owens</a><span>Vanderbilt’s Graduate School of Management</span></li>
        <li><a href="https://www.benrydal.com/" target="_blank" rel="noopener noreferrer">Ben Rydal Shapiro</a><span>Post-doctoral researcher at Georgia Tech and the SLaM Lab, as credited in the original project</span></li>
      </ul>
    </section>
    <section className="about-section">
      <span className="eyebrow">NORTH NASHVILLE</span><h2>Nashville’s Historic Jefferson Street</h2>
      <p>Nashville’s Historic Jefferson Street was once home to a vibrant, economically successful, and socially cohesive Black community. Beyond three historically Black colleges and universities, an elementary and high school, innumerable businesses, and numerous civic organizations, it also starred as Nashville’s <em>original</em> music row.</p>
      <p>The neighborhood was home to hundreds of businesses, including nightclubs and music venues, from the 1930s through the 1960s. Over those years, it welcomed famous artists including Duke Ellington, Ray Charles, and Etta James, and provided venues for musicians such as Jimi Hendrix, Marion James, Gene Allison, Jessie Boyce, and more.</p>
      <p>In the late 1960s, the routing of Interstate 40 destroyed this music row and, many residents argue, the neighborhood and community. These interactive maps are a small attempt to document that history and give voice to people who once lived, worked, and played there.</p>
      <p>Visit <a href="#/tiny-history-desk">Tiny History Desk</a> for community oral history interviews collected by the Jefferson Street Sound Museum in December 2019 and January 2020, supported by a Metro Arts grant.</p><p>Use this site’s Explore page to follow the Nashville civil rights story. Visit the original collection for <a href="https://lab.vanderbilt.edu/slamstories/" target="_blank" rel="noopener noreferrer">music and civil rights history, and personal stories from past and present residents</a>.</p>
    </section>
    <p className="content-credit">Lab introduction and historical context supplied for this project and adapted from <a href="https://lab.vanderbilt.edu/slamstories/" target="_blank" rel="noopener noreferrer">Space, Learning, and Mobility Stories</a>.</p>
    <details className="prototype-notes"><summary>Photographs, sources &amp; map credits</summary><p>Historical photographs and modern place views are identified in their captions. Each stop includes image credits, source links, and further reading. Context photographs illustrate a setting and do not claim to show a specific event. Photo licenses and attribution details are listed with each image.</p><p>Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>. Connections follow the story sequence rather than verified walking directions.</p></details>
  </main>;
}

