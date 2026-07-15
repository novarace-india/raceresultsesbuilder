# TODO — NovaRace RR14 StartList Builder

This document contains planned features, improvements, and known issues for future development.

---

## 🎯 High Priority

### 1. Error Handling & Validation
- [ ] Add retry logic for API sync failures
- [ ] Implement partial sync recovery (resume from last successful batch)
- [ ] Add validation for duplicate contest numbers across sources
- [ ] Validate timing point names are unique
- [ ] Add warning for very large files (>10,000 rows)

### 2. Data Import Improvements
- [ ] Support for .ods (OpenDocument Spreadsheet) files
- [ ] Support for .tsv (Tab-Separated Values) files
- [ ] Add preview before import for each source file
- [ ] Implement column reordering in mapping step
- [ ] Add "Reset to Auto" button for column mapping

### 3. Export Enhancements
- [ ] Add option to export only selected contests
- [ ] Include participant photos in export (if available)
- [ ] Generate QR codes for participant cards
- [ ] Add PDF export for printed lists
- [ ] Support custom ZIP folder naming

---

## 🚀 Medium Priority

### 4. User Experience
- [ ] Add undo/redo functionality for all edits
- [ ] Implement drag-and-drop reordering for contests
- [ ] Add keyboard shortcuts (Ctrl+S to save, Ctrl+Z to undo)
- [ ] Create onboarding tour for first-time users
- [ ] Add dark/light theme toggle (currently dark only)

### 5. Timing Point Features
- [ ] Import timing points from GPX files
- [ ] Export timing points as GPX/KML
- [ ] Add elevation data from Google Maps API
- [ ] Calculate distances between timing points
- [ ] Add timing point photos (attach images to checkpoints)

### 6. Split Configuration
- [ ] Auto-generate splits based on actual route (GPX)
- [ ] Add split templates for common distances (5K, 10K, Half Marathon, Marathon)
- [ ] Validate split distances against total distance
- [ ] Add pace calculator based on target finish time
- [ ] Support variable split intervals

### 7. Age Group Features
- [ ] Import age groups from CSV
- [ ] Export age groups to CSV
- [ ] Add common age group presets (World Athletics, USATF, etc.)
- [ ] Calculate age group statistics
- [ ] Support custom age group formulas

---

## 💡 Low Priority

### 8. Advanced Features
- [ ] Multi-language support (i18n)
- [ ] Support for team scoring systems
- [ ] Wave start time configuration
- [ ] Corral/bib range assignments
- [ ] Equipment tracking (chips, transponders)

### 9. Integration
- [ ] Integration with popular registration platforms
  - [ ] RunSignUp
  - [ ] Race Roster
  - [ ] Active.com
  - [ ] MyLaps
- [ ] Webhook support for real-time updates
- [ ] REST API for external integrations
- [ ] Export to other timing software formats

### 10. Analytics & Reporting
- [ ] Participant demographics dashboard
- [ ] Historical data comparison
- [ ] Registration trend analysis
- [ ] Export statistics as charts/images

---

## 🐛 Known Issues

### Current Bugs
- [ ] Date parsing may fail for dates with separators like "." in non-European locales
- [ ] Auto-mapping may incorrectly map "Phone" column to "CellPhone" in some edge cases
- [ ] Large files (>50MB) may cause browser performance issues
- [ ] API sync may timeout for very large datasets

### Browser Compatibility
- [ ] Geolocation may not work in some browsers without HTTPS
- [ ] File download may be blocked by popup blockers in some browsers
- [ ] Some CSS features may not render correctly in older browsers

---

## 📋 Code Quality

### Refactoring
- [ ] Split monolithic HTML file into separate JS/CSS modules
- [ ] Add unit tests for core functions
- [ ] Add integration tests for full workflow
- [ ] Implement proper error boundaries
- [ ] Add TypeScript definitions for better IDE support

### Documentation
- [ ] Add JSDoc comments for all public functions
- [ ] Create API documentation
- [ ] Add inline code examples
- [ ] Create video tutorials

### Performance
- [ ] Implement virtual scrolling for large datasets
- [ ] Add Web Worker for heavy processing
- [ ] Optimize memory usage for large files
- [ ] Implement lazy loading for export options

---

## 🔮 Future Vision

### Phase 2: Collaboration Features
- Multi-user support with real-time collaboration
- Role-based access control (Admin, Editor, Viewer)
- Comment system for data review
- Audit trail for changes

### Phase 3: Cloud Features
- Cloud storage for event configurations
- Event templates and presets
- Automatic backups
- Cross-device synchronization

### Phase 4: Advanced Analytics
- AI-powered data quality suggestions
- Predictive analytics for registration trends
- Automated report generation
- Integration with business intelligence tools

---

## 📅 Release Schedule

### v1.3 (Next Release)
- Fix known bugs
- Add undo/redo
- Improve error messages
- Add export presets

### v1.4
- Multi-language support
- Team scoring systems
- Wave start configuration

### v2.0
- Modular architecture
- Cloud features
- Advanced analytics

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Setup
1. Clone the repository
2. Open `rr14_startlist_builder.html` in a modern browser
3. Make your changes
4. Test thoroughly with sample data
5. Submit a pull request

### Code Style
- Use consistent indentation (2 spaces)
- Add comments for complex logic
- Follow existing naming conventions
- Keep functions small and focused

---

## 📞 Support

For issues and questions:
- GitHub Issues: [Create an issue](../../issues)
- Email: support@novarace.in

---

## 📝 Changelog

### v1.2 (Current)
- Multi-file upload support
- Direct API sync to RR14
- LED presenter layouts
- SMS/WhatsApp exporter generation
- Improved error handling

### v1.1
- Split configuration
- Age group management
- Timing point GPS capture
- ZIP export

### v1.0
- Initial release
- Basic column mapping
- Data validation
- StartList export

---

*Last updated: 2026-07-15*
