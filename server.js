const express = require('express');
const fetch = require('node-fetch'); 
const cors = require('cors'); 
const app = express();
// חובה: השרת יקשיב לפורט ש-Render מגדיר לו
const PORT = process.env.PORT || 8080; 

// מאפשר לאפליקציית ה-React לגשת לשרת
app.use(cors()); 

// נקודת הקצה שאפליקציית ה-React תפנה אליה
app.get('/api/render-apps', async (req, res) => {
    // קורא את המפתח האמיתי ממשתנה הסביבה ב-Render
    const RENDER_API_KEY = process.env.RENDER_API_KEY; 

    if (!RENDER_API_KEY) {
        return res.status(500).json({ 
            error: "RENDER_API_KEY environment variable is not set. Missing environment variable step on Render." 
        });
    }

    try {
        // ביצוע הקריאה ל-API של Render
        // כולל את הפרמטרים המדויקים שצוינו בלוגיקת הדמה: includePreviews ו-limit
        const response = await fetch('https://api.render.com/v1/services?includePreviews=true&limit=20', {
            method: 'GET',
            headers: {
                // המפתח נשלח בכותרת Authorization
                'Authorization': `Bearer ${RENDER_API_KEY}`,
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch apps. Render status: ${response.status}.`);
        }

        const data = await response.json();
        // מחזיר את הנתונים המלאים של השירותים לאפליקציית ה-React
        res.json(data); 

    } catch (error) {
        console.error('Error fetching Render apps:', error);
        res.status(500).json({ error: 'Internal server error while fetching applications list.' });
    }
});

// גורם לשרת להישאר "חי" בפורט של Render
app.listen(PORT, () => {
    console.log(`Node Server listening on port ${PORT}`);
});