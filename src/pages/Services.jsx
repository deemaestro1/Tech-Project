import React from 'react';
import { Box, Typography, Grid, Card, CardContent, CardMedia, Button } from '@mui/material';

const servicesData = [
  { title: "Web Development", description: "We build responsive and modern websites.", image: "https://via.placeholder.com/300x140" },
  { title: "Mobile App Development", description: "Custom apps for iOS and Android platforms.", image: "https://via.placeholder.com/300x140" },
  { title: "SEO Optimization", description: "Improve your website ranking on search engines.", image: "https://via.placeholder.com/300x140" },
];

const Services = () => {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h3" align="center" gutterBottom>
        Our Services
      </Typography>
      <Grid container spacing={4} columns={12}>
        {servicesData.map((service, index) => (
          <Grid key={index} xs={12} sm={6} md={4}> {/* xs/sm/md shorthand works in v6 */}
            <Card sx={{ maxWidth: 345, m: "auto", boxShadow: 3 }}>
              <CardMedia
                component="img"
                height="140"
                image={service.image}
                alt={service.title}
              />
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  {service.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {service.description}
                </Typography>
              </CardContent>
              <Box sx={{ p: 2, textAlign: 'center' }}>
                <Button variant="contained" color="primary">
                  Learn More
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Services;
