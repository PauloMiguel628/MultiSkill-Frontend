const fs = require('fs');

// We can't access Dexie directly from node like this because it's a browser IndexedDB wrapper.
// But we can create a script that modifies initial data if there is a seeder, or just add a UI button to seed, or do it directly in CourseCatalog/Dashboard on mount just once!
