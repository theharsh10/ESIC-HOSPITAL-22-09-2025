# ESIC Pune Hospital Dashboard

A comprehensive real-time hospital performance dashboard for Dhanwantari Hospital (ESIC Pune), designed to optimize patient flow, enhance clinical outcomes, and improve operational efficiency through evidence-based management approaches.

## Features

### 🏥 Hospital Command Center (Overview)
- Live patient metrics and KPIs
- Real-time bed occupancy monitoring
- Monthly patient footfall trends
- Emergency case tracking
- Pharmacy and prescription analytics

### 👨‍⚕️ OPD Module
- Specialization-wise patient check-ins
- New registration tracking
- Gynecology OPD (ANC/PNC monitoring)
- Trend analysis and forecasting

### 🛏️ IPD Module
- Patient classification (ESIC/PMJAY)
- Ward-wise admission tracking
- Bed occupancy heatmap
- Surgical procedure monitoring
- Delivery outcome tracking

### 🫀 ICU Module
- Real-time ICU bed monitoring
- Patient outcome tracking
- Critical care metrics
- Weekly trend analysis

### 🧪 Laboratory Module
- Sample collection/dispatch tracking
- Disease-specific monitoring
- Laboratory workload analytics
- Positive case alerts

### 🔄 Referral Module
- Multi-facility referral tracking
- Referral flow visualization
- Performance analytics

### 🚨 Alerts & Notifications
- Automated critical alerts
- Bed occupancy warnings
- Lab positive case notifications
- Performance improvement suggestions

### ⚙️ Admin & Data Management
- KPI target vs achievement tracking
- Facility master data
- Export capabilities (CSV, Excel, PDF)
- Performance benchmarking

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Charts**: Chart.js for interactive data visualization
- **Icons**: Font Awesome 6.0
- **Responsive**: Bootstrap-compatible responsive design
- **Real-time**: Live data updates and notifications

## Installation & Setup

### Prerequisites
- Web server (Apache/Nginx) or local development server
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Quick Start

1. **Clone or Download**
   ```bash
   git clone <repository-url>
   cd esic-pune-dashboard
   ```

2. **File Structure**
   ```
   esic-pune-dashboard/
   ├── index.html          # Main dashboard page
   ├── style.css           # Stylesheet with healthcare theme
   ├── app.js             # Dashboard functionality
   └── README.md          # This file
   ```

3. **Local Development**
   - **Option 1**: Open `index.html` directly in your web browser
   - **Option 2**: Use a local server (recommended for full functionality)
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Python 2
     python -m SimpleHTTPServer 8000
     
     # Node.js (if you have http-server installed)
     npx http-server
     ```

4. **Access Dashboard**
   - Direct: Open `index.html` in browser
   - Local server: Navigate to `http://localhost:8000`

## Usage Guide

### Navigation
- Use the top tab navigation to switch between modules
- Each tab maintains independent filters and data views
- Real-time clock and last updated timestamp in header

### Filters
- **Time Period**: Day/Week/Month/Quarter/Year views
- **Specialization**: Filter by medical department
- **Date Range**: Custom date range selection
- **Location**: City and hospital type filters
- Click "Apply Filters" to update data views

### Data Export
- Each tab includes export options (CSV, Excel, PDF)
- Click export buttons for immediate download
- Exports respect current filter settings

### Interactive Charts
- Hover over chart elements for detailed information
- Click on legend items to toggle data series
- Charts are responsive and mobile-friendly

### Alerts Management
- Real-time alerts appear in the Alerts tab
- Color-coded priority system (success, info, warning, danger)
- Mark alerts as read or refresh for updates
- Actionable insights with task assignment

## Customization

### Color Theme
The dashboard uses a healthcare-compliant red and white theme. To modify colors, update the CSS variables in `style.css`:

```css
:root {
  --color-primary: rgb(192, 21, 47);        /* ESIC Red */
  --color-secondary: rgb(33, 128, 141);     /* Teal */
  --color-background: rgb(252, 252, 249);   /* Cream */
  /* ... other color variables */
}
```

### Data Integration
To connect real data sources, modify the `data` object in `app.js`:

```javascript
// Replace static data with API calls
this.data = await this.fetchHospitalData();
```

### Adding New Metrics
1. Add data structure in `app.js`
2. Create visualization function
3. Add UI elements in `index.html`
4. Style with CSS in `style.css`

## Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized for real-time updates
- Lazy loading of charts per tab
- Efficient DOM manipulation
- Responsive design for all screen sizes
- Print-friendly styles included

## Security Considerations

- No server-side dependencies
- Client-side only (no sensitive data exposure)
- HTTPS recommended for production deployment
- Input sanitization for filter values

## Deployment

### GitHub Pages
1. Upload files to GitHub repository
2. Enable GitHub Pages in repository settings
3. Select source branch (main/master)
4. Dashboard will be available at `https://yourusername.github.io/repository-name`

### Web Server
1. Upload files to web server directory
2. Ensure proper MIME types for .css and .js files
3. Configure HTTPS (recommended)
4. Test all functionality

### CDN/Static Hosting
Compatible with:
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting

## Troubleshooting

### Charts Not Loading
- Ensure Chart.js CDN is accessible
- Check browser console for JavaScript errors
- Verify internet connection for external dependencies

### Responsive Issues
- Test on various screen sizes
- Check CSS media queries
- Validate viewport meta tag

### Filter Not Working
- Verify form elements have correct IDs
- Check JavaScript event listeners
- Test with browser developer tools

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/improvement`)
3. Commit changes (`git commit -am 'Add new feature'`)
4. Push to branch (`git push origin feature/improvement`)
5. Create Pull Request

## License

This project is developed for ESIC Pune Hospital by DigiFacility Team – DPH_CoE.

## Support

For technical support or feature requests:
- Create an issue in the GitHub repository
- Contact the DigiFacility Team
- Refer to inline code comments for implementation details

## Version History

- **v1.0** (2025.09.18) - Initial release with full dashboard functionality
- Real-time monitoring capabilities
- Mobile-responsive design
- Complete module integration

---

**Copyright © DigiFacility Team – DPH_CoE**