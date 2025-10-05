import React, { Component } from "react";
import ApiFetchItem from "./ApiFetchItem";

export class ApiFetch extends Component {
  articles = [
    {
      source: {
        id: null,
        name: "Deadline",
      },
      author: "Dade Hayes",
      title:
        "NBCUniversal And YouTube TV Reach Short-Term Extension As They Negotiate Carriage Renewal - Deadline",
      description:
        "NBCUniversal and YouTube TV have reached a short-term extension as they negotiate a new carriage deal.",
      url: "http://deadline.com/2025/09/nbcuniversal-reaches-short-term-extension-youtube-tv-carriage-deal-1236567122/",
      urlToImage:
        "https://deadline.com/wp-content/uploads/2025/09/Nbc.jpg?w=1024",
      publishedAt: "2025-10-01T04:12:00Z",
      content:
        "NBCUniversal and YouTube TV have reached a short-term extension as they negotiate a new carriage deal.\r\nThe companies’ current agreement was slated to expire at midnight ET on Tuesday.\r\nIn a statemen… [+1998 chars]",
    },
    {
      source: {
        id: null,
        name: "CNBC",
      },
      author: "Pia Singh",
      title:
        "Stock futures are lower as government shuts down: Live updates - CNBC",
      description:
        "The stock market has typically glided by previous government shutdowns — but this one could be riskier given the slew of economic conditions at play.",
      url: "https://www.cnbc.com/2025/09/30/stock-market-today-live-updates.html",
      urlToImage:
        "https://image.cnbcfm.com/api/v1/image/108205758-1759244566497-Traders-Photo-20250930-KK-PRESS-024.jpg?v=1759244708&w=1920&h=1080",
      publishedAt: "2025-10-01T04:07:00Z",
      content:
        "Stock futures edged lower early Wednesday as investors assessed the ramifications of the U.S. government shutdown.\r\nFutures tied to the Dow Jones Industrial Average fell 192 points, or 0.41%. S&amp;P… [+3083 chars]",
    },
    {
      source: {
        id: null,
        name: "NPR",
      },
      author: "James Doubek",
      title: "Change is brewing in the coffee industry. What lies ahead? - NPR",
      description:
        "Coffee growers are facing climate change, labor shortages and incomes below the poverty line. On International Coffee Day, we take stock of the industry behind the beverage.",
      url: "https://www.npr.org/2025/09/30/nx-s1-5553625/coffee-day-farmers-industry-climate-change-labor-stenophylla",
      urlToImage:
        "https://npr.brightspotcdn.com/dims3/default/strip/false/crop/8256x4644+0+860/resize/1400/quality/100/format/jpeg/?url=http%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2Fd6%2F78%2Fb201a2a1483495695d6103d30064%2Fgettyimages-2225489968.jpg",
      publishedAt: "2025-10-01T03:09:24Z",
      content:
        "Coffee growers are dealing with a lot right now.\r\nMost immediately, the Trump administration's tariffs, which threaten their sales, add to the ongoing challenges of pests and diseases for coffee prod… [+7406 chars]",
    },
    {
      source: {
        id: null,
        name: "Variety",
      },
      author: "Todd Spangler",
      title: "Univision Goes Dark on YouTube TV - Variety",
      description:
        "Google's YouTube TV has dropped Univision's local TV stations along with other TelevisaUnivision networks after the two sides failed to come to terms on a contract renewal Tuesday.",
      url: "https://variety.com/2025/tv/news/univision-goes-dark-on-youtube-tv-blackout-televisaunivision-1236535360/",
      urlToImage:
        "https://variety.com/wp-content/uploads/2025/09/GettyImages-1312549437.jpg?w=1000&h=563&crop=1",
      publishedAt: "2025-10-01T01:51:00Z",
      content:
        "Google’s YouTube TV has dropped Univision‘s local TV stations — along with other TelevisaUnivision-owned networks — after the two sides failed to come to terms on a contract renewal Tuesday.\r\nIf Tele… [+3823 chars]",
    },
    {
      source: {
        id: "techcrunch",
        name: "TechCrunch",
      },
      author: "Kirsten Korosec",
      title:
        "U.S. government takes stake in Canadian lithium miner and its Nevada mining project - TechCrunch",
      description:
        "The U.S. Department of Energy has taken equity stakes in Canadian company Lithium Americas and its Nevada mining joint venture with General Motors as part",
      url: "https://techcrunch.com/2025/09/30/u-s-government-takes-stake-in-canadian-lithium-miner-and-its-nevada-mining-project/",
      urlToImage:
        "https://techcrunch.com/wp-content/uploads/2024/10/GettyImages-2157883094.jpeg?resize=1200,742",
      publishedAt: "2025-10-01T01:14:42Z",
      content:
        "The U.S. Department of Energy has taken equity stakes in Canadian company Lithium Americas and its Nevada mining joint venture with General Motors as part of a renegotiation of a federal loan.\r\nUnder… [+2173 chars]",
    },
    {
      source: {
        id: null,
        name: "BBC News",
      },
      author: null,
      title:
        "Australia sunscreen scandal grows as more products pulled off shelves - BBC",
      description:
        "The scandal has prompted a massive backlash in the world's biggest skin cancer hotspot.",
      url: "https://www.bbc.com/news/articles/c62qdje2ll4o",
      urlToImage:
        "https://ichef.bbci.co.uk/news/1024/branded_news/80c6/live/8ea388e0-9e5b-11f0-84a5-3b487a8b7460.jpg",
      publishedAt: "2025-10-01T00:51:19Z",
      content:
        "A sunscreen scandal in Australia is continuing to grow, with 18 products now pulled from shelves in the skin cancer hotspot over safety concerns.\r\nAnalysis by a consumer advocacy group in June found … [+3614 chars]",
    },
    {
      source: {
        id: "ign",
        name: "IGN",
      },
      author: "IGN Staff",
      title:
        "Prime Big Deal Days 2025: Everything We Know About Amazon's October Sale - IGN",
      description: "Everything you need to know ahead of the sales event.",
      url: "https://www.ign.com/articles/amazon-prime-big-deal-days-2025-news-and-predictions",
      urlToImage:
        "https://assets-prd.ignimgs.com/2025/09/15/october-prime-day-sale-announced-dates-ign-1757936495080.png?width=1280&format=jpg&auto=webp&quality=80",
      publishedAt: "2025-10-01T00:23:11Z",
      content:
        "The next major sale kicks off next week. Amazon's Prime Big Deal Days event is set to begin on October 7 and run through October 8 this year with discounts exclusively available to Prime members. Thi… [+9382 chars]",
    },
    {
      source: {
        id: null,
        name: "The Denver Post",
      },
      author: "Aldo Svaldi",
      title:
        "Downtown tax district plans to buy Denver Pavilions mall under $37 million deal - The Denver Post",
      description:
        "“Just as the revitalization of Union Station brought new life to Lower Downtown, a reimagined Pavilions will rejuvenate the landscape of Upper Downtown.”",
      url: "https://www.denverpost.com/2025/09/30/denver-pavilions-city-purchase-downtown/",
      urlToImage:
        "https://www.denverpost.com/wp-content/uploads/2025/05/TDP-L-DOWNTOWN-DENVER_1857.jpg?w=1024&h=683",
      publishedAt: "2025-09-30T22:02:32Z",
      content:
        "The struggling Denver Pavilions could gain a new lease on life after a special city taxing district charged with helping revive downtown announced an agreement to purchase the open-air mall for $37 m… [+3686 chars]",
    },
    {
      source: {
        id: "ars-technica",
        name: "Ars Technica",
      },
      author: "Ashley Belanger",
      title:
        "Critics slam OpenAI’s parental controls while users rage, “Treat us like adults” - Ars Technica",
      description:
        "OpenAI still isn’t doing enough to protect teens, suicide prevention experts say.",
      url: "https://arstechnica.com/tech-policy/2025/09/critics-slam-openais-parental-controls-while-users-rage-treat-us-like-adults/",
      urlToImage:
        "https://cdn.arstechnica.net/wp-content/uploads/2025/09/GettyImages-2236544077-1024x648.jpg",
      publishedAt: "2025-09-30T21:30:58Z",
      content: null,
    },
    {
      source: {
        id: null,
        name: "Sec.gov",
      },
      author: null,
      title: "Simpson Thacher & Bartlett LLP - SEC.gov",
      description: null,
      url: "https://www.sec.gov/rules-regulations/no-action-interpretive-exemptive-letters/division-investment-management-staff-no-action-interpretive-letters/simpsonthacherbartlett093025",
      urlToImage: null,
      publishedAt: "2025-09-30T20:37:30Z",
      content:
        "Sections 17(f) and 26(a) of the Investment Company Act of 1940 and rules thereunderSection 206(4) of the Investment Advisers Act of 1940 and Rule 206(4)-2 thereunder\r\nSeptember 30, 2025\r\nYour letter … [+12132 chars]",
    },
    {
      source: {
        id: null,
        name: "KING5.com",
      },
      author: "Megan Divers",
      title:
        "Recalled ready-to-eat pasta meals may be linked to multistate deadly listeria outbreak - king5.com",
      description:
        "Federal officials are warning consumers about meals sold at Walmart, Albertsons and Safeway, and Trader Joe's that are potentially contaminated with listeria.",
      url: "https://www.king5.com/article/news/nation-world/listeria-outbreak-recalled-ready-to-eat-pasta-meals-trader-joes-walmart-albertsons/507-dcc1d1d9-4df6-4653-9b95-574b2ed3fc32",
      urlToImage:
        "https://media.king5.com/assets/CCT/images/d859fb32-6f0e-495e-b4ef-c7007dc46b95/20250926T233411/d859fb32-6f0e-495e-b4ef-c7007dc46b95_1140x641.jpg",
      publishedAt: "2025-09-30T20:35:00Z",
      content:
        "WASHINGTON Federal food safety officials are warning consumers to throw away or return certain ready-to-eat pasta meals sold at Walmart, Albertsons, Safeway and Trader Joe's that may be contaminated … [+3242 chars]",
    },
    {
      source: {
        id: null,
        name: "Barron's",
      },
      author: "Barron's",
      title:
        "Firefly Stock Tumbles. Why Its Exploding Rocket Is a Big Deal. - Barron's",
      description: null,
      url: "https://www.barrons.com/articles/firefly-stock-prioce-rocket-explodes-ec9146a8",
      urlToImage: null,
      publishedAt: "2025-09-30T20:34:00Z",
      content: null,
    },
    {
      source: {
        id: "fortune",
        name: "Fortune",
      },
      author: "Nick Lichtenberg",
      title:
        "Ford CEO says America is ‘far behind’ rivals like China on blue-collar industry. ‘It is pretty humbling when you look at where we are’ - Fortune",
      description:
        "Michigan Gov. Gretchen Whitmer, speaking at Ford’s event on Tuesday, warned that she’s “very sober” about the stakes: “China will dominate.”",
      url: "https://fortune.com/2025/09/30/ford-ceo-jim-farley-gretchen-whitmer-america-far-behind-china-humbling/",
      urlToImage:
        "https://fortune.com/img-assets/wp-content/uploads/2025/09/GettyImages-1247112810.jpg?resize=1200,600",
      publishedAt: "2025-09-30T20:15:00Z",
      content:
        "Ford CEO Jim Farley welcomed hundreds of leaders on Tuesday from across Americas manufacturing, construction, and logistics sectors to the Ford Pro Accelerate summit at Detroits Michigan Central Stat… [+8258 chars]",
    },
    {
      source: {
        id: "the-washington-post",
        name: "The Washington Post",
      },
      author: "Chris Velazco",
      title:
        "DoorDash’s Dot delivery bots might be coming to a bike lane near you - The Washington Post",
      description:
        "Instead of short-range city deliveries, DoorDash’s new delivery robot is meant to ferry supplies through suburbia.",
      url: "https://www.washingtonpost.com/technology/2025/09/30/doordash-dot-robot-delivery/",
      urlToImage:
        "https://www.washingtonpost.com/wp-apps/imrs.php?src=https://arc-anglerfish-washpost-prod-washpost.s3.amazonaws.com/public/LJIHUGNOP5BWUXSCJP54DDKIKY_size-normalized.jpg&w=1440",
      publishedAt: "2025-09-30T20:00:00Z",
      content:
        "SAN FRANCISCO Whats red, has two eyes and can carry six large pizzas in its gaping maw?\r\nNo, its not some nightmare version of a ghost from Pac-Man. Its Dot DoorDashs first built-from-scratch autonom… [+97 chars]",
    },
    {
      source: {
        id: "the-wall-street-journal",
        name: "The Wall Street Journal",
      },
      author: "The Wall Street Journal",
      title:
        "Exclusive | Berkshire Hathaway Near $10 Billion Deal for Occidental’s Petrochemical Unit - The Wall Street Journal",
      description: null,
      url: "https://www.wsj.com/business/deals/berkshire-hathaway-occidental-petroleum-deal-80a78f2e",
      urlToImage: null,
      publishedAt: "2025-09-30T19:49:00Z",
      content: null,
    },
    {
      source: {
        id: "fortune",
        name: "Fortune",
      },
      author: "Sharon Goldman",
      title:
        "How OpenAI and Stripe’s latest move could blow up online shopping as we know it - Fortune",
      description:
        "By putting payments inside an AI chat, OpenAI and Stripe have set off a race to control the future of e-commerce—forcing brands, retailers, and even tech giants to rethink their playbooks.",
      url: "https://fortune.com/2025/09/30/openai-stripe-acp-chatgpt-instant-checkout-could-blow-up-online-shopping/",
      urlToImage:
        "https://fortune.com/img-assets/wp-content/uploads/2025/09/Instant-Checkout.png?resize=1200,600",
      publishedAt: "2025-09-30T19:33:00Z",
      content:
        "For decades, the rhythm of online shopping was predictable, if often frustrating: search, scroll, cart, checkout. Then social platforms like Facebook and Instagram shook things up by dropping product… [+5888 chars]",
    },
    {
      source: {
        id: null,
        name: "InsideEVs ",
      },
      author: "Patrick George",
      title:
        "General Motors And Ford Found A Way To Keep The EV Lease Credit Alive - InsideEVs",
      description:
        "For a few months more, anyway. The two American automakers are working with dealers to extend the $7,500 EV tax credit a bit longer.",
      url: "https://insideevs.com/news/774256/gm-ford-ev-tax-credit-december/",
      urlToImage:
        "https://cdn.motor1.com/images/mgl/vx08wK/s1/gm-ford-ev-tax-credit.jpg",
      publishedAt: "2025-09-30T19:28:00Z",
      content:
        "<ul><li>General Motors and Ford are working with their dealers to extend the $7,500 EV tax credit, which expires for other automakers today, Reuters first reported. </li><li>The automakers themselves… [+3121 chars]",
    },
  ];
  constructor() {
    super();
    this.state = {
      articles: this.articles,
      loading: false,
    };
  }
  render() {
    return (
      <div className=" container my-4">
        <div className="row">
          {this.state.articles.map((element) => {
           return <div className="col-md-4 my-3" key={element.url}>
               <ApiFetchItem
                title={element.title ? element.title.slice(0, 40) : ""}
                description={element.description ? element.description.slice(0, 80): ""}
                imageUrl={element.urlToImage ? element.urlToImage :"https://fortune.com/img-assets/wp-content/uploads/2025/09/GettyImages-1247112810.jpg?resize=1200,600"}
                newsUrl={element.url? element.url : ""}
              />
            </div>
  })}
        </div>
      </div>
    );
  }
}

export default ApiFetch;
