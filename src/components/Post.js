import { Button, Card, CardActions, CardContent, CardMedia, Grid, Typography } from '@mui/material'
import React, { useState } from 'react'

const Post = () => {
  const [showFullCardContent, setShowFullCardContent] = useState(false);

  return (
    <>
      <Grid size={4}>
        <Card sx={{
                backgroundImage:'url(https://t3.ftcdn.net/jpg/02/68/98/30/240_F_268983042_1K5CGBiKZWgkawPbpsW922ZSaL7hYmQQ.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
          padding: 2
        }}>
          <CardContent>
            <Typography variant='h4'>
              <strong>Affordable Adventures: Exploring the World Smartly </strong>
            </Typography>
            <Typography variant='subtitle2'>
              {showFullCardContent
                ? `A travel blog is a platform where travelers share their personal experiences, insights, and practical tips about exploring different destinations. It serves as both an inspiration and a guide for readers who are looking to plan their own trips. A well-crafted travel blog can include detailed destination guides, travel tips on budgeting and packing, personal stories that highlight unique cultural encounters, visually captivating photography, and ready-to-follow itineraries. The purpose is to inform, inspire, and connect with readers, showing them that travel can be both enriching and accessible. For example, a blog titled “How to Travel on a Budget Without Missing the Magic” could provide readers with practical advice on affordable accommodation, local dining options, cost-effective transportation, and free or low-cost experiences, while still capturing the beauty, culture, and excitement of each destination. In essence, a travel blog blends storytelling with actionable information, encouraging people to explore the world in ways that are both memorable and financially manageable.`
                : `A travel blog is a platform where travelers share their personal experiences, insights, and practical tips about exploring different destinations. It serves as both an inspiration and a guide for readers who are looking to plan their own trips. `              }
            </Typography>
          </CardContent>
          <CardActions>
            <Button 
              variant='contained' 
              color='primary'
              onClick={() => setShowFullCardContent(!showFullCardContent)}
            >
              {showFullCardContent ? 'Show Less' : 'Read More'}
            </Button>
          </CardActions>
        </Card>
      </Grid>

      {/* Leave the rest of your Typography content untouched */}
      <Grid container spacing={3}>
        <Grid size={6} margin={3}>
          <Typography variant='h5'>
            <strong>How to Travel on a Budget Without Missing the Magic</strong>
          </Typography>
          <Typography>
            Traveling the world does not have to be synonymous with overspending. With careful planning, informed choices, and a focus on authentic experiences, it is possible to explore breathtaking destinations while keeping expenses under control. Budget travel is less about restriction and more about intentional living — ensuring that every journey is both meaningful and financially sustainable.

            <br /><br /><strong>Plan with Purpose</strong>  
            The foundation of budget-friendly travel lies in preparation. Research destinations during off-peak seasons to take advantage of lower accommodation and transportation costs. Use fare comparison tools, set flight alerts, and be flexible with travel dates to secure the best deals. Booking in advance for popular attractions can also help avoid last-minute price surges.

            <br /><br /><strong>Choose Affordable Accommodation</strong>  
            Luxury resorts may be tempting, but alternative lodging options can offer greater cultural immersion and substantial savings. Consider guesthouses, hostels, locally-owned bed-and-breakfasts, or vacation rentals. Platforms that facilitate home exchanges or volunteer programs can also provide unique opportunities to stay for free while contributing to local communities.

            <br /><br /><strong>Travel Like a Local</strong>  
            Public transportation is often not only more economical but also a more authentic way to experience daily life in a destination. Walking tours, cycling, and shared rides can reveal perspectives that remain hidden to those confined to tourist buses or taxis. Local markets and street food stalls often deliver some of the most memorable — and affordable — culinary experiences.

            <br /><br /><strong>Prioritize Experiences Over Possessions</strong>  
            Budget travel thrives on the philosophy that memories outlast material purchases. Allocate funds toward activities that immerse you in the local culture, such as cooking classes, craft workshops, or guided nature walks, rather than souvenirs that may soon be forgotten.

            <br /><br /><strong>Leverage Technology for Savings</strong>  
            Travel apps can significantly reduce costs by aggregating real-time discounts on accommodations, transport, and dining. Many also provide offline maps, language assistance, and itinerary management, ensuring you save time as well as money.

            <br /><br />Traveling on a budget does not diminish the richness of the experience — it enhances it by encouraging curiosity, adaptability, and a deeper connection to each destination. With the right approach, every trip can be a balance of affordability and unforgettable adventure.
          </Typography>
        </Grid>
        <Grid size={4} margin={6} >
        <Card sx={{
            backgroundColor:'#bee5f4ff',
          padding: 2
        }}>
          <CardContent>
             <CardMedia
        component="img"
        height="194"
        image="https://media.tacdn.com/media/attractions-splice-spp-674x446/10/45/7a/a3.jpg"
              alt="Santorini coastline"
      /><br />
           <Typography variant='subtitle2'>
  {showFullCardContent
    ? `Santorini’s coastline is a breathtaking blend of dramatic volcanic cliffs, whitewashed villages, and sparkling blue waters. The island’s shores are as varied as they are beautiful—from the famous black sand beaches of Perissa and Kamari to the striking Red Beach, where rust-colored cliffs plunge into turquoise waves. Oia and Fira, perched high above the caldera, offer panoramic views of the Aegean Sea that are especially magical at sunset. Whether you’re exploring hidden coves by boat, savoring fresh seafood at a seaside taverna, or simply soaking in the sun on a quiet stretch of sand, Santorini’s coastline promises an unforgettable mix of natural beauty and Greek island charm.`
    : `Santorini’s coastline offers a stunning mix of volcanic cliffs, whitewashed villages, and crystal-clear waters — a paradise for travelers seeking both beauty and culture.`}
</Typography>

          </CardContent>
          <CardActions>
            <Button 
              variant='contained' 
              color='primary'
              onClick={() => setShowFullCardContent(!showFullCardContent)}
            >
              {showFullCardContent ? 'Show Less' : 'Read More'}
            </Button>
          </CardActions>
        </Card><br />
  <Typography variant='h5'>
    <strong>Exploring the Enchanting Coastline of Santorini</strong>
  </Typography>
  <Typography>
    Santorini’s shoreline is a masterpiece of nature, shaped by volcanic history and bathed in the crystal-blue waters of the Aegean. From dramatic cliffside villages to hidden pebble coves, the island offers a captivating mix of scenery, culture, and charm that draws travelers from all over the world.

    <br /><br /><strong>Begin in Oia</strong>  
    Perched on the northern tip of the island, Oia is famous for its whitewashed buildings, blue-domed churches, and sweeping views of the caldera. Strolling through its narrow lanes, you’ll discover boutique shops, art galleries, and vantage points for the island’s legendary sunsets.

    <br /><br /><strong>Discover Unique Beaches</strong>  
    Unlike typical golden sands, Santorini’s beaches come in striking colors. The Red Beach, framed by rust-hued cliffs, offers a dramatic setting for swimming and photography. Kamari and Perissa feature distinctive black volcanic sand, while Vlychada’s sculpted white cliffs give it a lunar-like beauty.


  </Typography>

      </Grid>
      
      </Grid>
    </>
  )
}

export default Post
