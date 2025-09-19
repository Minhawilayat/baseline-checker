export interface FeatureInfo {
    id: string;
    name: string;
    description: string;
    baselineStatus: string;
    baselineDate: string;
    supportedBy: {
        chrome?: string;
        firefox?: string;
        safari?: string;
        edge?: string;
    };
    specUrl?: string;
    mdnUrl?: string;
    group: string;
}

const features: Record<string, FeatureInfo> = {
    'grid': {
        id: 'grid',
        name: 'CSS Grid Layout',
        description: 'CSS Grid Layout excels at dividing a page into major regions or defining the relationship in terms of size, position, and layer, between parts of a control built from HTML primitives.',
        baselineStatus: 'high',
        baselineDate: '2017-03-14',
        supportedBy: {
            chrome: '57',
            firefox: '52',
            safari: '10.1',
            edge: '16'
        },
        specUrl: 'https://drafts.csswg.org/css-grid/',
        mdnUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout',
        group: 'css'
    },
    'flexbox': {
        id: 'flexbox',
        name: 'CSS Flexible Box Layout',
        description: 'CSS Flexible Box Layout, commonly known as Flexbox, is a CSS 3 web layout model that allows responsive elements within a container to be automatically arranged depending on screen size.',
        baselineStatus: 'high',
        baselineDate: '2015-10-27',
        supportedBy: {
            chrome: '29',
            firefox: '28',
            safari: '9',
            edge: '12'
        },
        specUrl: 'https://drafts.csswg.org/css-flexbox/',
        mdnUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout',
        group: 'css'
    },
    'subgrid': {
        id: 'subgrid',
        name: 'CSS Subgrid',
        description: 'CSS Subgrid extends the CSS Grid Layout model to allow grid items to themselves become grid containers, creating nested grids that share the same grid tracks.',
        baselineStatus: 'low',
        baselineDate: '2022-11-15',
        supportedBy: {
            chrome: '117',
            firefox: '71',
            safari: '16',
            edge: '117'
        },
        specUrl: 'https://drafts.csswg.org/css-grid-2/#subgrids',
        mdnUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout/Subgrid',
        group: 'css'
    },
    'container-queries': {
        id: 'container-queries',
        name: 'CSS Container Queries',
        description: 'CSS Container Queries allow you to apply styles to an element based on the size of its container rather than the viewport.',
        baselineStatus: 'low',
        baselineDate: '2023-05-16',
        supportedBy: {
            chrome: '111',
            firefox: '110',
            safari: '16',
            edge: '111'
        },
        specUrl: 'https://drafts.csswg.org/css-contain-3/#container-queries',
        mdnUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Container_Queries',
        group: 'css'
    },
    'fetch': {
        id: 'fetch',
        name: 'Fetch API',
        description: 'The Fetch API provides a JavaScript interface for accessing and manipulating parts of the HTTP pipeline, such as requests and responses.',
        baselineStatus: 'high',
        baselineDate: '2015-10-27',
        supportedBy: {
            chrome: '42',
            firefox: '39',
            safari: '10.1',
            edge: '14'
        },
        specUrl: 'https://fetch.spec.whatwg.org/',
        mdnUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API',
        group: 'javascript'
    },
    'async-await': {
        id: 'async-await',
        name: 'Async/Await',
        description: 'The async and await keywords enable asynchronous, promise-based behavior to be written in a cleaner style, avoiding the need to explicitly configure promise chains.',
        baselineStatus: 'high',
        baselineDate: '2017-03-14',
        supportedBy: {
            chrome: '57',
            firefox: '52',
            safari: '10.1',
            edge: '16'
        },
        specUrl: 'https://tc39.es/ecma262/#sec-async-function-definitions',
        mdnUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function',
        group: 'javascript'
    },
    'web-workers': {
        id: 'web-workers',
        name: 'Web Workers',
        description: 'Web Workers make it possible to run a script operation in a background thread separate from the main execution thread of a web application.',
        baselineStatus: 'high',
        baselineDate: '2010-06-22',
        supportedBy: {
            chrome: '4',
            firefox: '3.5',
            safari: '4',
            edge: '12'
        },
        specUrl: 'https://html.spec.whatwg.org/multipage/workers.html',
        mdnUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API',
        group: 'javascript'
    },
    'css-variables': {
        id: 'css-variables',
        name: 'CSS Variables (Custom Properties)',
        description: 'CSS Variables (Custom Properties) allow developers to define reusable values in CSS that can be used throughout a document.',
        baselineStatus: 'high',
        baselineDate: '2017-03-14',
        supportedBy: {
            chrome: '49',
            firefox: '31',
            safari: '9.1',
            edge: '15'
        },
        specUrl: 'https://drafts.csswg.org/css-variables/',
        mdnUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties',
        group: 'css'
    }
};

export function getFeatureInfo(featureName: string): FeatureInfo | undefined {
    // Check for exact match
    if (features[featureName]) {
        return features[featureName];
    }
    
    // Check for partial matches
    const lowerFeatureName = featureName.toLowerCase();
    for (const [key, feature] of Object.entries(features)) {
        if (lowerFeatureName.includes(key) || key.includes(lowerFeatureName)) {
            return feature;
        }
    }
    
    return undefined;
}

export function getAllFeatures(): FeatureInfo[] {
    return Object.values(features);
}
