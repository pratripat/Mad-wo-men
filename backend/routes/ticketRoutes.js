const express = require('express');
const router = express.Router();
const ticketController = require('../controllers/ticketController');

/**
 * @route GET /api/events
 * @description Get all available events
 * @access Public
 */
router.get('/events', (req, res) => {
  const mockEvents = [
    {
      id: '1',
      title: 'MAD(wo)MEN Hackathon 2024',
      description: 'Join us for an exciting hackathon focused on building the future of Web3 and blockchain technology.',
      date: '2024-12-15T10:00:00Z',
      location: 'San Francisco, CA',
      price: 50,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop',
      totalTickets: 100,
      soldTickets: 45
    },
    {
      id: '2',
      title: 'Web3 Developer Conference',
      description: 'A comprehensive conference covering the latest developments in Web3, DeFi, and NFT technologies.',
      date: '2024-12-20T09:00:00Z',
      location: 'New York, NY',
      price: 150,
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=600&fit=crop',
      totalTickets: 200,
      soldTickets: 120
    },
    {
      id: '3',
      title: 'Blockchain Innovation Summit',
      description: 'Explore cutting-edge blockchain innovations and network with industry leaders.',
      date: '2024-12-25T14:00:00Z',
      location: 'Austin, TX',
      price: 75,
      image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&h=600&fit=crop',
      totalTickets: 150,
      soldTickets: 89
    }
  ];
  
  res.json(mockEvents);
});

/**
 * @route POST /api/tickets/mint
 * @description Mint a new ticket (NFT) for an attendee
 * @access Private (Organizer only)
 */
router.post('/mint', ticketController.mintTicket);

/**
 * @route POST /api/tickets/checkIn
 * @description Check in a ticket (update metadata URI to post-event state)
 * @access Private (Organizer only)
 */
router.post('/checkIn', ticketController.checkIn);

/**
 * @route GET /api/tickets/stats
 * @description Get system statistics
 * @access Public
 */
router.get('/stats', ticketController.getStats);

/**
 * @route GET /api/tickets/owner/:address
 * @description Get all tickets for a specific owner address
 * @access Public
 */
router.get('/owner/:address', ticketController.getTicketsByOwner);

/**
 * @route GET /api/tickets/:tokenId
 * @description Get ticket information by token ID
 * @access Public
 */
router.get('/:tokenId', ticketController.getTicket);

module.exports = router;
