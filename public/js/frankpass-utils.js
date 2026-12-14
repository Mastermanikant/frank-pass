/**
 * FrankPass Utilities
 * Centralized logic for platform normalization, SSO brand aliasing, and UI helpers.
 * Shared between Web and Extension.
 */

const FrankPassUtils = (function () {
    
    // Global Aliases: mapping input & sibling brands to canonical Single Sign-On (SSO) slug
    const GLOBAL_ALIASES = {
        // Google Ecosystem (100% Unified Google Account SSO)
        'google': 'google',
        'gmail': 'google',
        'googlemail': 'google',
        'gdrive': 'google',
        'googledrive': 'google',
        'gphotos': 'google',
        'gdocs': 'google',
        'gpay': 'google',
        'googlepay': 'google',
        'gemini': 'google',
        'googleaccount': 'google',
        'goog': 'google',
        'yt': 'google',
        'youtube': 'google',
        'youtubemusic': 'google',
        'youtubestudio': 'google',
        'ytstudio': 'google',

        // Microsoft Ecosystem (Unified Microsoft Account SSO)
        'ms': 'microsoft',
        'microsoft': 'microsoft',
        'outlook': 'microsoft',
        'live': 'microsoft',
        'hotmail': 'microsoft',
        'msn': 'microsoft',
        'office365': 'microsoft',
        'office': 'microsoft',
        'microsoft365': 'microsoft',
        'onedrive': 'microsoft',
        'xbox': 'microsoft',
        'skype': 'microsoft',
        'bing': 'microsoft',
        'copilot': 'microsoft',

        // Apple Ecosystem (Unified Apple ID / iCloud SSO)
        'apple': 'apple',
        'appleid': 'apple',
        'icloud': 'apple',
        'itunes': 'apple',
        'appstore': 'apple',
        'applemusic': 'apple',
        'appletv': 'apple',

        // Adobe Ecosystem (Unified Adobe ID SSO)
        'adobe': 'adobe',
        'creativecloud': 'adobe',
        'behance': 'adobe',
        'photoshop': 'adobe',
        'adobefonts': 'adobe',
        'adobestock': 'adobe',
        'lightroom': 'adobe',

        // Yahoo Ecosystem
        'yahoo': 'yahoo',
        'ymail': 'yahoo',
        'yahoomail': 'yahoo',
        'yahoofinance': 'yahoo',

        // Meta / Social Ecosystem
        'fb': 'facebook',
        'meta': 'facebook',
        'facebook': 'facebook',
        'messenger': 'facebook',
        'x': 'twitter',
        'tw': 'twitter',
        'twtr': 'twitter',
        'twitter': 'twitter',
        'ig': 'instagram',
        'insta': 'instagram',
        'instagram': 'instagram',
        'threads': 'instagram',
        'wa': 'whatsapp',
        'whatsapp': 'whatsapp',
        'amzn': 'amazon',
        'amazon': 'amazon',
        'primevideo': 'amazon',
        'audible': 'amazon',
        'snap': 'snapchat',
        'snapchat': 'snapchat',
        'pin': 'pinterest',
        'pinterest': 'pinterest',
        'gh': 'github',
        'github': 'github',
        'pp': 'paypal',
        'paypal': 'paypal',
        'tt': 'tiktok',
        'tiktok': 'tiktok',
        'nf': 'netflix',
        'netflix': 'netflix',
        'tv': 'twitch',
        'twitch': 'twitch',
        'st': 'steam',
        'steam': 'steam',
        'dc': 'discord',
        'discord': 'discord',
        'rd': 'reddit',
        'reddit': 'reddit',
        'tg': 'telegram',
        'telegram': 'telegram',
        'ln': 'linkedin',
        'linkedin': 'linkedin',
        'spotify': 'spotify',

        // Cloud, AI & DevOps Independent Slugs
        'aws': 'aws',
        'amazonwebservices': 'aws',
        'awsconsole': 'aws',
        'azure': 'azure',
        'microsoftazure': 'azure',
        'azureportal': 'azure',
        'gcp': 'googlecloud',
        'googlecloud': 'googlecloud',
        'oraclecloud': 'oraclecloud',
        'ibmcloud': 'ibmcloud',
        'alibabacloud': 'alibabacloud',
        'digitalocean': 'digitalocean',
        'hetzner': 'hetzner',
        'linode': 'linode',
        'cloudflare': 'cloudflare',
        'cf': 'cloudflare',
        'cloudflareworkers': 'cloudflare',
        'cloudflarepages': 'cloudflare',
        'vercel': 'vercel',
        'netlify': 'netlify',
        'supabase': 'supabase',
        'mongodbatlas': 'mongodbatlas',
        'render': 'render',
        'railway': 'railway',
        'flyio': 'flyio',
        'openai': 'openai',
        'chatgpt': 'chatgpt',
        'claude': 'anthropic',
        'anthropic': 'anthropic',
        'perplexity': 'perplexity',
        'huggingface': 'huggingface',
        'postman': 'postman',
        'sentry': 'sentry',
        'datadog': 'datadog',
        'grafana': 'grafana',
        'jira': 'jira',
        'confluence': 'confluence',
        'atlassian': 'atlassian',
        'bitbucket': 'bitbucket',
        'gitlab': 'gitlab',
        'hostinger': 'hostinger',

        // E-Commerce Merchant & Seller Specific Slugs
        'amazonseller': 'amazonseller',
        'amazonsellercentral': 'amazonseller',
        'amazonkdp': 'amazonkdp',
        'kdp': 'amazonkdp',
        'amazonauthor': 'amazonkdp',
        'amazonassociates': 'amazonassociates',
        'amazonaffiliate': 'amazonassociates',
        'amazonmerch': 'amazonmerch',
        'amazonads': 'amazonads',
        'flipkartseller': 'flipkartseller',
        'shopifyadmin': 'shopifyadmin',
        'swiggypartner': 'swiggypartner',
        'zomatomerchant': 'zomatomerchant',

        // Indian Financial, Tax, Investment & Govt Aliases
        'boi': 'bankofindia',
        'bankofindiaboi': 'bankofindia',
        'bankofindia-boi': 'bankofindia',
        'incometaxdepartmentefilingportal': 'incometaxdepartmente',
        'incometaxdepartmente-filingportal': 'incometaxdepartmente',
        'bankofbarodabob': 'bankofbaroda',
        'bankofbaroda-bob': 'bankofbaroda',
        'bankofmaharashtrabom': 'bankofmaharashtra',
        'statebankofindiasbi': 'statebankofindia',
        'statebankofindia-sbi': 'statebankofindia',
        'centralbankofindiacentralbank': 'centralbankofindia',
        'unionbankofindiaunionbank': 'unionbankofindia',
        'canarabankcanara': 'canarabank',
        'cityunionbankcub': 'cityunionbank',
        'southindianbanksib': 'southindianbank',
        'sbi': 'statebankofindia',
        'onlinesbi': 'statebankofindia',
        'yono': 'statebankofindia',
        'yonosbi': 'statebankofindia',
        'yonobusiness': 'sbicorporate',
        'sbiyonobusiness': 'sbicorporate',
        'yonobusinesssbi': 'sbicorporate',
        'sbicorporate': 'sbicorporate',
        'sbicorporatebanking': 'sbicorporate',
        'sbicorp': 'sbicorporate',
        'sbicard': 'sbicard',
        'sbismart': 'sbisecurities',
        'sbisecurities': 'sbisecurities',
        'pnb': 'punjabnationalbank',
        'pnbone': 'punjabnationalbank',
        'pnbcorp': 'pnbcorporate',
        'pnbcorporate': 'pnbcorporate',
        'hdfc': 'hdfcbank',
        'hdfcnetbanking': 'hdfcbank',
        'hdfccorporate': 'hdfccorporate',
        'hdfcsec': 'hdfcsecurities',
        'hdfcsecurities': 'hdfcsecurities',
        'icici': 'icicibank',
        'imobile': 'icicibank',
        'icicicorporate': 'icicicorporate',
        'icicidirect': 'icicidirect',
        'axis': 'axisbank',
        'axisnetbanking': 'axisbank',
        'axiscorporate': 'axiscorporate',
        'axisdirect': 'axisdirect',
        'kotak': 'kotakmahindrabank',
        'kotak811': 'kotakmahindrabank',
        'kotakcorporate': 'kotakcorporate',
        'kotaksecurities': 'kotaksecurities',
        'bob': 'bankofbaroda',
        'bobworld': 'bankofbaroda',
        'bobcorporate': 'bobcorporate',
        'canara': 'canarabank',
        'canaracorporate': 'canaracorporate',
        'unionbank': 'unionbankofindia',
        'unionbankcorporate': 'unionbankcorporate',
        'idfc': 'idfcfirstbank',
        'idfcfirst': 'idfcfirstbank',
        'rbl': 'rblbank',
        'federal': 'federalbank',
        'fednet': 'federalbank',
        'fednetbank': 'federalbank',
        'indusind': 'indusindbank',
        'zerodha': 'zerodha',
        'kite': 'zerodha',
        'coin': 'zerodha',
        'groww': 'groww',
        'upstox': 'upstox',
        'angelone': 'angelone',
        'dhan': 'dhan',
        'cams': 'camsonline',
        'camsonline': 'camsonline',
        'kfin': 'kfintech',
        'kfintech': 'kfintech',
        'cdsl': 'cdsl',
        'cdslindia': 'cdsl',
        'nsdl': 'nsdl',
        'mfcentral': 'mfcentral',
        'itr': 'incometax',
        'incometax': 'incometax',
        'incometaxefiling': 'incometax',
        'gst': 'gstportal',
        'gstportal': 'gstportal',
        'gstn': 'gstportal',
        'epfo': 'epfo',
        'uan': 'epfo',
        'epfouan': 'epfo',
        'parivahan': 'parivahansewa',
        'sarathi': 'parivahansewa',
        'vahan': 'parivahansewa',
        'passport': 'passportseva',
        'passportseva': 'passportseva',
        'passportindia': 'passportseva',
        'digilocker': 'digilocker',
        'digiyatra': 'digiyatra',
        'fastag': 'fastag',
        'ihmcl': 'fastag',
        'fastagihmcl': 'fastag',
        'cowin': 'cowinportal',
        'abha': 'abhaportal',
        'abdm': 'abhaportal',
        'nps': 'npstrust',
        'enps': 'npstrust',
        'npstrust': 'npstrust',
        'umang': 'umang',
        'jio': 'jio',
        'myjio': 'jio',
        'jiocinema': 'jiocinema',
        'jiosaavn': 'jiosaavn',
        'jiopay': 'jiopaymentsbank',
        'jiopaymentsbank': 'jiopaymentsbank',
        'airtel': 'airtel',
        'airtelthanks': 'airtel',
        'airtelmoney': 'airtelpaymentsbank',
        'airtelpaymentsbank': 'airtelpaymentsbank',
        'paytm': 'paytm',
        'paytmmoney': 'paytmmoney',
        'paytmbank': 'paytmpaymentsbank',
        'paytmpaymentsbank': 'paytmpaymentsbank',
        'vi': 'vodafoneidea',
        'myvi': 'vodafoneidea',
        'vodafone': 'vodafoneidea',
        'idea': 'vodafoneidea',
        'bsnl': 'bsnl',
        'irctc': 'irctc',
        'irctcair': 'irctcair',
        'irctctourism': 'irctctourism',
        'indane': 'indane',
        'indanegas': 'indane',
        'indianoil': 'indane',
        'ioc': 'indane',
        'iocl': 'indane',
        'bharatgas': 'bharatgas',
        'ebharatgas': 'bharatgas',
        'hpgas': 'hpgas',
        'myhpgas': 'hpgas',
        'uppcl': 'uppcl',
        'upenergy': 'uppcl',
        'uppclonline': 'uppcl',
        'mahavitaran': 'msedcl',
        'msedcl': 'msedcl',
        'mahadiscom': 'msedcl',
        'tatapower': 'tatapower',
        'tataneu': 'tataneu',
        'tatacliq': 'tatacliq',
        'adanielectricity': 'adanielectricity',
        'bses': 'bses',
        'bsesdelhi': 'bses',
        'bsesyamuna': 'bses',
        'bsesrajdhani': 'bses',
        'bescom': 'bescom',

        // Global Govt & Public Services Aliases
        'irs': 'internalrevenueservice',
        'ssa': 'socialsecurityadministration',
        'dmv': 'dmvportal',
        'uscis': 'uscis',
        'logingov': 'logingov',
        'idme': 'idme',
        'usps': 'usps',
        'govuk': 'govuk',
        'hmrc': 'hmrc',
        'dvla': 'dvla',
        'nhs': 'nhs',
        'cra': 'canadarevenueagency',
        'servicecanada': 'servicecanada',
        'mygov': 'mygovau',
        'ato': 'australiantaxoffice',
        'singpass': 'singpass',
        'uaepass': 'uaepass',
        'absher': 'absher',
        'nafath': 'nafath'
    };

    // Full Domain & Subdomain Specific Exceptions (100% Comprehensive Industry Registry)
    const VISUAL_ALIASES = {
        // --- 1. Cloud, AI, DevOps & Infrastructure Platforms ---
        'aws.amazon.com': 'aws',
        'console.aws.amazon.com': 'aws',
        'signin.aws.amazon.com': 'aws',
        'repost.aws': 'aws',
        'builder.aws': 'aws',
        'portal.azure.com': 'azure',
        'dev.azure.com': 'azure',
        'azure.microsoft.com': 'azure',
        'console.cloud.google.com': 'googlecloud',
        'cloud.google.com': 'googlecloud',
        'cloud.oracle.com': 'oraclecloud',
        'myservices.oracle.com': 'oraclecloud',
        'cloud.ibm.com': 'ibmcloud',
        'iam.cloud.ibm.com': 'ibmcloud',
        'intl.alibabacloud.com': 'alibabacloud',
        'account.alibabacloud.com': 'alibabacloud',
        'console.digitalocean.com': 'digitalocean',
        'cloud.digitalocean.com': 'digitalocean',
        'console.hetzner.cloud': 'hetzner',
        'robot.hetzner.com': 'hetzner',
        'cloud.linode.com': 'linode',
        'dash.cloudflare.com': 'cloudflare',
        'cloudflare.com': 'cloudflare',
        'one.dash.cloudflare.com': 'cloudflare',
        'workers.cloudflare.com': 'cloudflare',
        'pages.cloudflare.com': 'cloudflare',
        'dashboard.vercel.com': 'vercel',
        'app.netlify.com': 'netlify',
        'app.supabase.com': 'supabase',
        'cloud.mongodb.com': 'mongodbatlas',
        'dashboard.render.com': 'render',
        'railway.app': 'railway',
        'fly.io': 'flyio',
        'chatgpt.com': 'chatgpt',
        'chat.openai.com': 'chatgpt',
        'platform.openai.com': 'openai',
        'claude.ai': 'anthropic',
        'console.anthropic.com': 'anthropic',
        'app.slack.com': 'slack',
        'slack.com': 'slack',
        'app.postman.com': 'postman',
        'identity.getpostman.com': 'postman',
        'admin.atlassian.com': 'atlassian',
        'id.atlassian.com': 'atlassian',
        'jira.atlassian.com': 'jira',
        'confluence.atlassian.com': 'confluence',
        'bitbucket.org': 'bitbucket',
        'gitlab.com': 'gitlab',
        'github.com': 'github',
        'gist.github.com': 'github',
        'app.datadoghq.com': 'datadog',
        'app.sentry.io': 'sentry',
        'app.grafana.net': 'grafana',
        'grafana.net': 'grafana',

        // --- 2. Amazon & E-Commerce Sub-Services ---
        'sellercentral.amazon.com': 'amazonseller',
        'sellercentral.amazon.in': 'amazonseller',
        'sellercentral-europe.amazon.com': 'amazonseller',
        'kdp.amazon.com': 'amazonkdp',
        'author.amazon.com': 'amazonkdp',
        'affiliate-program.amazon.com': 'amazonassociates',
        'affiliate-program.amazon.in': 'amazonassociates',
        'merch.amazon.com': 'amazonmerch',
        'advertising.amazon.com': 'amazonads',
        'seller.flipkart.com': 'flipkartseller',
        'admin.shopify.com': 'shopifyadmin',
        'partners.shopify.com': 'shopifyadmin',
        'partner.swiggy.com': 'swiggypartner',
        'merchant.zomato.com': 'zomatomerchant',

        // --- 3. Telecom & Fintech Payments Banks ---
        'payments.airtel.in': 'airtelpaymentsbank',
        'pay.airtel.in': 'airtelpaymentsbank',
        'airtelbank.com': 'airtelpaymentsbank',
        'airtelpaymentsbank.in': 'airtelpaymentsbank',
        'jiopay.com': 'jiopaymentsbank',
        'jiopaymentsbank.com': 'jiopaymentsbank',
        'paytmbank.com': 'paytmpaymentsbank',
        'paytmmoney.com': 'paytmmoney',

        // --- 4. Retail & Corporate NetBanking & Institutional Finance ---
        'yonobusiness.sbi.bank.in': 'sbicorporate',
        'yonobusiness.sbi': 'sbicorporate',
        'corp.onlinesbi.sbi': 'sbicorporate',
        'corp.onlinesbi.bank.in': 'sbicorporate',
        'corp.onlinesbi.com': 'sbicorporate',
        'retail.onlinesbi.sbi': 'statebankofindia',
        'retail.onlinesbi.bank.in': 'statebankofindia',
        'onlinesbi.sbi': 'statebankofindia',
        'onlinesbi.bank.in': 'statebankofindia',
        'onlinesbi.com': 'statebankofindia',
        'sbi.bank.in': 'statebankofindia',
        'sbi.co.in': 'statebankofindia',
        'sbicard.com': 'sbicard',
        'sbicard.sbi': 'sbicard',
        'sbismart.com': 'sbisecurities',
        'sbisecurities.in': 'sbisecurities',
        'hdfc.bank.in': 'hdfcbank',
        'hdfcbank.bank.in': 'hdfcbank',
        'netbanking.hdfcbank.bank.in': 'hdfcbank',
        'corporatebanking.hdfcbank.bank.in': 'hdfccorporate',
        'netbanking.hdfcbank.com': 'hdfcbank',
        'corporatebanking.hdfcbank.com': 'hdfccorporate',
        'hdfcsec.com': 'hdfcsecurities',
        'mycards.hdfcbank.com': 'hdfcmycards',
        'icici.bank.in': 'icicibank',
        'icicibank.bank.in': 'icicibank',
        'corporate.icicibank.com': 'icicicorporate',
        'corporate.icicibank.bank.in': 'icicicorporate',
        'cibnext.icicibank.com': 'icicicorporate',
        'infinity.icicibank.com': 'icicibank',
        'icicidirect.com': 'icicidirect',
        'axis.bank.in': 'axisbank',
        'axisbank.bank.in': 'axisbank',
        'netbanking.axisbank.com': 'axisbank',
        'corporate.axisbank.com': 'axiscorporate',
        'corporate.axisbank.bank.in': 'axiscorporate',
        'corporatebanking.axisbank.com': 'axiscorporate',
        'axisdirect.in': 'axisdirect',
        'kotak.bank.in': 'kotakmahindrabank',
        'kotakbank.bank.in': 'kotakmahindrabank',
        'netbanking.kotak.com': 'kotakmahindrabank',
        'corporate.kotak.com': 'kotakcorporate',
        'corporate.kotak.bank.in': 'kotakcorporate',
        'kotaksecurities.com': 'kotaksecurities',
        'bobibanking.com': 'bankofbaroda',
        'corp.bobibanking.com': 'bobcorporate',
        'bob.bank.in': 'bankofbaroda',
        'bankofbaroda.bank.in': 'bankofbaroda',
        'pnb.bank.in': 'punjabnationalbank',
        'pnbindia.bank.in': 'punjabnationalbank',
        'pnbcorp.bank.in': 'pnbcorporate',
        'pnbcorp.com': 'pnbcorporate',
        'netpnb.com': 'punjabnationalbank',
        'canara.bank.in': 'canarabank',
        'canarabank.bank.in': 'canarabank',
        'canarabank.in': 'canarabank',
        'netbanking.canarabank.in': 'canarabank',
        'corporate.canarabank.in': 'canaracorporate',
        'corporate.canarabank.bank.in': 'canaracorporate',
        'unionbank.bank.in': 'unionbankofindia',
        'unionbankofindia.bank.in': 'unionbankofindia',
        'unionbankonline.co.in': 'unionbankofindia',
        'corp.unionbankonline.co.in': 'unionbankcorporate',
        'corp.unionbank.bank.in': 'unionbankcorporate',
        'idfcfirst.bank.in': 'idfcfirstbank',
        'idfcfirstbank.bank.in': 'idfcfirstbank',
        'indusind.bank.in': 'indusindbank',
        'federalbank.bank.in': 'federalbank',
        'rblbank.bank.in': 'rblbank',
        'boi.bank.in': 'bankofindia',
        'bankofindia.bank.in': 'bankofindia',
        'centralbank.bank.in': 'centralbankofindia',
        'iob.bank.in': 'indianoverseasbank',
        'uco.bank.in': 'ucobank',
        'rbi.org.in': 'rbi',

        // --- 5. Unified Global SSO Ecosystems (Google, MS, Apple, Adobe, Meta) ---
        // Google & YouTube 100% Unified Fleet
        'google.com': 'google',
        'google.co.in': 'google',
        'gmail.com': 'google',
        'googlemail.com': 'google',
        'mail.google.com': 'google',
        'accounts.google.com': 'google',
        'myaccount.google.com': 'google',
        'drive.google.com': 'google',
        'docs.google.com': 'google',
        'sheets.google.com': 'google',
        'slides.google.com': 'google',
        'forms.google.com': 'google',
        'keep.google.com': 'google',
        'photos.google.com': 'google',
        'play.google.com': 'google',
        'meet.google.com': 'google',
        'chat.google.com': 'google',
        'calendar.google.com': 'google',
        'contacts.google.com': 'google',
        'gemini.google.com': 'google',
        'colab.research.google.com': 'google',
        'firebase.google.com': 'google',
        'console.firebase.google.com': 'google',
        'pay.google.com': 'google',
        'one.google.com': 'google',
        'blog.google': 'google',
        'about.google': 'google',
        'safety.google': 'google',
        'store.google': 'google',
        'workspace.google': 'google',
        'g.co': 'google',
        'goo.gl': 'google',
        'youtube.com': 'google',
        'youtu.be': 'google',
        'm.youtube.com': 'google',
        'studio.youtube.com': 'google',
        'music.youtube.com': 'google',
        'tv.youtube.com': 'google',
        'kids.youtube.com': 'google',
        'artists.youtube.com': 'google',
        'creator.youtube.com': 'google',
        'artists.youtube': 'google',
        'music.youtube': 'google',

        // Microsoft Consumer Fleet
        'microsoft.com': 'microsoft',
        'outlook.com': 'microsoft',
        'outlook.live.com': 'microsoft',
        'hotmail.com': 'microsoft',
        'live.com': 'microsoft',
        'msn.com': 'microsoft',
        'login.live.com': 'microsoft',
        'login.microsoftonline.com': 'microsoft',
        'office.com': 'microsoft',
        'office365.com': 'microsoft',
        'microsoft365.com': 'microsoft',
        'onedrive.live.com': 'microsoft',
        'onedrive.com': 'microsoft',
        'xbox.com': 'microsoft',
        'skype.com': 'microsoft',
        'bing.com': 'microsoft',
        'copilot.microsoft.com': 'microsoft',

        // Apple Fleet
        'apple.com': 'apple',
        'icloud.com': 'apple',
        'appleid.apple.com': 'apple',
        'account.apple.com': 'apple',
        'itunes.apple.com': 'apple',
        'appstore.com': 'apple',
        'music.apple.com': 'apple',
        'tv.apple.com': 'apple',
        'developer.apple.com': 'apple',
        'appstoreconnect.apple.com': 'apple',
        'findmy.apple.com': 'apple',

        // Adobe Fleet
        'adobe.com': 'adobe',
        'account.adobe.com': 'adobe',
        'creativecloud.adobe.com': 'adobe',
        'behance.net': 'adobe',
        'fonts.adobe.com': 'adobe',
        'stock.adobe.com': 'adobe',
        'firefly.adobe.com': 'adobe',
        'lightroom.adobe.com': 'adobe',

        // Social Media & Messaging
        'fb.com': 'facebook',
        'facebook.com': 'facebook',
        'm.facebook.com': 'facebook',
        'messenger.com': 'facebook',
        'instagram.com': 'instagram',
        'ig.me': 'instagram',
        'threads.net': 'instagram',
        'web.whatsapp.com': 'whatsapp',
        'whatsapp.com': 'whatsapp',
        'wa.me': 'whatsapp',
        'web.telegram.org': 'telegram',
        'telegram.org': 'telegram',
        't.me': 'telegram',
        'discord.com': 'discord',
        'discord.gg': 'discord',
        'spotify.com': 'spotify',
        'open.spotify.com': 'spotify',
        'artists.spotify.com': 'spotify',
        'app.element.io': 'matrix',
        'bit.ly': 'bitly',
        'amzn.to': 'amazon',
        'amzn.in': 'amazon',
        'primevideo.com': 'amazon',
        'audible.com': 'amazon',
        'audible.in': 'amazon',

        // --- 6. Indian & Global Public / Regulatory Services & Utilities ---
        'incometax.gov.in': 'incometax',
        'incometaxindiaefiling.gov.in': 'incometax',
        'gst.gov.in': 'gstportal',
        'services.gst.gov.in': 'gstportal',
        'epfindia.gov.in': 'epfo',
        'unifiedportal-mem.epfindia.gov.in': 'epfo',
        'parivahan.gov.in': 'parivahansewa',
        'sarathi.parivahan.gov.in': 'parivahansewa',
        'vahan.parivahan.gov.in': 'parivahansewa',
        'passportindia.gov.in': 'passportseva',
        'portal2.passportindia.gov.in': 'passportseva',
        'portal1.passportindia.gov.in': 'passportseva',
        'digilocker.gov.in': 'digilocker',
        'fastag.ihmcl.com': 'fastag',
        'ihmcl.com': 'fastag',
        'ihmcl.co.in': 'fastag',
        'abha.abdm.gov.in': 'abhaportal',
        'abdm.gov.in': 'abhaportal',
        'enps.nsdl.com': 'npstrust',
        'enps.kfintech.com': 'npstrust',
        'enps.camsonline.com': 'npstrust',
        'enps.nsdl.co.in': 'npstrust',
        'npscra.nsdl.co.in': 'npstrust',
        'upenergy.in': 'uppcl',
        'www.upenergy.in': 'uppcl',
        'uppclonline.com': 'uppcl',
        'www.uppclonline.com': 'uppcl',
        'mahadiscom.in': 'msedcl',
        'wss.mahadiscom.in': 'msedcl',
        'billpayment.mahadiscom.in': 'msedcl',
        'bsesdelhi.com': 'bses',
        'www.bsesdelhi.com': 'bses',
        'bsesyamuna.com': 'bses',
        'bsesrajdhani.com': 'bses',
        'bescom.karnataka.gov.in': 'bescom',
        'bescom.org': 'bescom',
        'bescom.co.in': 'bescom',
        'cx.indianoil.in': 'indane',
        'indianoil.in': 'indane',
        'cx.indianoil.co.in': 'indane',
        'ebharatgas.com': 'bharatgas',
        'my.ebharatgas.com': 'bharatgas',
        'bharatpetroleum.in': 'bharatgas',
        'myhpgas.in': 'hpgas',
        'hindustanpetroleum.com': 'hpgas',
        'myvi.in': 'vodafoneidea',
        'www.myvi.in': 'vodafoneidea',
        'vi.in': 'vodafoneidea',
        'vodafone.in': 'vodafoneidea',
        'ideacellular.com': 'vodafoneidea',
        'fednetbank.com': 'federalbank',
        'www.fednetbank.com': 'federalbank',
        'cdslindia.com': 'cdsl',
        'web.cdslindia.com': 'cdsl',
        'myeasitoken.cdslindia.com': 'cdsl',
        'easitoken.cdslindia.com': 'cdsl',
        'kite.zerodha.com': 'zerodha',
        'groww.in': 'groww',
        'upstox.com': 'upstox',
        'pro.upstox.com': 'upstox',
        'irctc.co.in': 'irctc',
        'air.irctc.co.in': 'irctcair',
        'irctctourism.com': 'irctctourism',
        'irs.gov': 'internalrevenueservice',
        'ssa.gov': 'socialsecurityadministration',
        'gov.uk': 'govuk',
        'canada.ca': 'canadarevenueagency'
    };

    // Human-friendly ecosystem labels & hints
    const ECOSYSTEM_LABELS = {
        'google': 'Google Account SSO (Unified Gmail, YouTube, Drive & Docs)',
        'microsoft': 'Microsoft Account SSO (Unified Outlook, Office 365 & Xbox)',
        'apple': 'Apple ID / iCloud Unified Account',
        'adobe': 'Adobe Creative Cloud ID',
        'facebook': 'Meta / Facebook Platform',
        'instagram': 'Instagram & Threads Media Account',
        'amazon': 'Amazon Retail Shopping & Prime Video',
        'aws': 'Amazon Web Services (AWS Cloud Infrastructure)',
        'azure': 'Microsoft Azure Cloud & Entra ID',
        'oraclecloud': 'Oracle Cloud Infrastructure',
        'ibmcloud': 'IBM Cloud Platform',
        'alibabacloud': 'Alibaba Cloud',
        'cloudflare': 'Cloudflare Global Edge Platform',
        'amazonseller': 'Amazon Seller Central Hub',
        'amazonkdp': 'Amazon Kindle Direct Publishing',
        'amazonassociates': 'Amazon Associates / Affiliate',
        'amazonmerch': 'Merch by Amazon',
        'amazonads': 'Amazon Advertising Platform',
        'flipkartseller': 'Flipkart Seller Hub',
        'shopifyadmin': 'Shopify Store Admin',
        'swiggypartner': 'Swiggy Partner Portal',
        'zomatomerchant': 'Zomato Merchant Portal',
        'airtelpaymentsbank': 'Airtel Payments Bank',
        'jiopaymentsbank': 'Jio Payments Bank',
        'paytmpaymentsbank': 'Paytm Payments Bank',
        'paytmmoney': 'Paytm Money (Stocks & MF)',
        'icicibank': 'ICICI Bank Retail NetBanking',
        'icicicorporate': 'ICICI Bank Corporate NetBanking',
        'icicidirect': 'ICICI Direct Investments',
        'hdfcbank': 'HDFC Bank Retail NetBanking',
        'hdfccorporate': 'HDFC Bank Corporate Banking',
        'hdfcsecurities': 'HDFC Securities',
        'hdfcmycards': 'HDFC MyCards Portal',
        'statebankofindia': 'State Bank of India Retail NetBanking',
        'sbicorporate': 'SBI YONO Business / Corporate Banking',
        'sbicard': 'SBI Credit Card Portal',
        'sbisecurities': 'SBI Securities / Demat',
        'axisbank': 'Axis Bank Retail NetBanking',
        'axiscorporate': 'Axis Bank Corporate NetBanking',
        'axisdirect': 'Axis Direct Investments',
        'kotakmahindrabank': 'Kotak Mahindra Retail NetBanking',
        'kotakcorporate': 'Kotak Corporate Banking',
        'kotaksecurities': 'Kotak Securities',
        'bobcorporate': 'Bank of Baroda Corporate',
        'pnbcorporate': 'PNB Corporate NetBanking',
        'canaracorporate': 'Canara Bank Corporate',
        'unionbankcorporate': 'Union Bank Corporate',
        'googlecloud': 'Google Cloud Platform (GCP Console)',
        'chatgpt': 'OpenAI ChatGPT',
        'openai': 'OpenAI Developer Platform',
        'anthropic': 'Anthropic Claude AI & Console',
        'slack': 'Slack Workspace',
        'postman': 'Postman API Platform',
        'jira': 'Atlassian Jira Software',
        'confluence': 'Atlassian Confluence',
        'atlassian': 'Atlassian Cloud Admin',
        'bitbucket': 'Atlassian Bitbucket',
        'gitlab': 'GitLab DevOps Platform',
        'github': 'GitHub Developer Platform',
        'datadog': 'Datadog Cloud Monitoring',
        'sentry': 'Sentry Application Performance',
        'grafana': 'Grafana Cloud Observability',
        'matrix': 'Matrix / Element Secure Chat',
        'incometax': 'Income Tax Department e-Filing Portal',
        'gstportal': 'GST Portal India',
        'epfo': 'EPFO Member Portal (UAN)',
        'parivahansewa': 'Parivahan Sewa (DL & RC)',
        'irctcair': 'IRCTC Air Flight Booking',
        'irctctourism': 'IRCTC Tourism Portal'
    };

    // Known multi-part Second Level Domains (SLDs / Public Suffixes)
    const MULTI_TENANT_DOMAINS = new Set(["000webhostapp.com", "accelo.com", "activehosted.com", "addigy.com", "airbrake.io", "aivencloud.com", "algolia.net", "aliyuncs.com", "amazoncognito.com", "amocrm.com", "amplifyapp.com", "anvil.app", "app.github.dev", "appdynamics.com", "applytojob.com", "apps.dynatrace.com", "appspot.com", "asia-south1.run.app", "assembla.com", "astronomer.io", "atlassian.net", "auth0-china.cn", "auth0.au", "auth0.com", "auth0.eu", "auth0.jp", "automationanywhere.com", "azuredatabricks.net", "azureedge.net", "azurefd.net", "azurestaticapps.net", "azurewebsites.net", "b-cdn.net", "b2clogin.com", "baidubce.com", "bamboohr.com", "bandcamp.com", "base.shop", "base.vn", "beanstalkapp.com", "bearblog.dev", "beehiiv.com", "bettermode.io", "betteruptime.com", "beyondtrustcloud.com", "bigcartel.com", "bigcommerce.com", "bitbucket.io", "bitrix24.com", "bitrix24.com.br", "bitrix24.de", "bitrix24.es", "bitrix24.eu", "bitrix24.fr", "bitrix24.in", "blob.core.windows.net", "blogspot.com", "blueprismcloud.com", "box.com", "breezy.hr", "bubbleapps.io", "budibase.app", "cafe24.com", "campaign-archive.com", "canny.io", "capsulecrm.com", "cargo.site", "carrd.co", "centrify.com", "chargebee.com", "checkfront.com", "chronosphere.io", "ciamlogin.com", "citrixcloud.net", "classplusapp.com", "classx.co.in", "clerk.accounts.dev", "clickfunnels.com", "cloud-iam.com", "cloud.databricks.com", "cloud.looker.com", "cloudapp.azure.com", "cloudapp.net", "cloudbees.com", "cloudflareaccess.com", "cloudflarestream.com", "cloudforce.com", "cloudfront.net", "cloudfunctions.net", "cloudwaysapps.com", "codebasehq.com", "convertkit.page", "convex.cloud", "convex.site", "cornerstonedemand.com", "createsend.com", "cribl.cloud", "crm.dynamics.com", "cronitor.link", "csb.app", "csod.com", "cultureamp.com", "cyberark.cloud", "cybozu.cn", "cybozu.com", "dagster.cloud", "ddns.net", "deno.dev", "desire2learn.com", "deskera.com", "deskpro.com", "digitaloceanspaces.com", "directus.app", "discourse.cloud", "docebosaas.com", "document360.io", "domo.com", "dorik.io", "dreamhosters.com", "dreamwidth.org", "duckdns.org", "dynamics.com", "dynatrace.com", "dynu.net", "easy.co", "easyredmine.com", "easystore.co", "ecwid.com", "edunext.co.in", "egnyte.com", "elasticbeanstalk.com", "eloqua.com", "epizy.com", "erpnext.com", "europe-west1.run.app", "exacttarget.com", "expose.dev", "extremecloudiq.com", "fandom.com", "fastspring.com", "fc2.com", "featurebase.app", "fedena.com", "feishu.cn", "firebaseapp.com", "flarum.cloud", "fly.dev", "flywheelstaging.com", "fogbugz.com", "force.com", "forgerock.io", "format.com", "fourthwall.com", "frappe.cloud", "freshbooks.com", "freshdesk.ae", "freshdesk.br.com", "freshdesk.ca", "freshdesk.co.uk", "freshdesk.com", "freshdesk.com.au", "freshdesk.de", "freshdesk.es", "freshdesk.eu", "freshdesk.fr", "freshdesk.in", "freshdesk.jp", "freshdesk.nl", "freshdesk.nz", "freshdesk.sg", "freshservice.com", "freshstatus.io", "frill.co", "fusionauth.io", "gcp.databricks.com", "getoutline.com", "ghost.io", "gitbook.io", "github.io", "gitlab.io", "gitpod.io", "glide.page", "glitch.me", "gnomio.com", "googleusercontent.com", "gorgias.com", "grafana.net", "graphy.com", "greenhouse.io", "gumroad.com", "haloitsm.com", "halopsa.com", "hana.ondemand.com", "hankocloud.io", "hashnode.dev", "hasura.app", "hatenablog.com", "hatenablog.jp", "headwayapp.co", "helpscoutdocs.com", "helpshift.com", "herokuapp.com", "hex.site", "hf.space", "higherlogic.com", "hivebrite.com", "hopto.org", "hostingersite.com", "hub.loginradius.com", "huducloud.com", "hund.io", "icims.com", "idaptive.app", "ikas.shop", "imweb.me", "infinityfreeapp.com", "infusionsoft.com", "instamojo.com", "instatus.com", "instructure.com", "invisioncommunity.com", "itch.io", "itglue.com", "jamfcloud.com", "jcink.net", "jetbrains.space", "jimdofree.com", "jimdosite.com", "jobbersites.com", "jumpseller.com", "kajabi.com", "kandji.io", "kayako.com", "kimai.cloud", "kinde.com", "kinsta.cloud", "kintone.com", "kommo.com", "kustomerapp.com", "kxcdn.com", "lambda-url.ap-south-1.on.aws", "lambda-url.us-east-1.on.aws", "larksuite.com", "launchnotes.io", "leadpages.net", "learnyst.com", "lightning.force.com", "list-manage.com", "litmos.com", "live.dynatrace.com", "livedoor.blog", "livejournal.com", "loca.lt", "loggly.com", "lojaintegrada.com.br", "looker.com", "makeshop.jp", "manuscript.com", "marketo.com", "masto.host", "mataroa.blog", "mavenlink.com", "medium.com", "memberclicks.net", "memberful.com", "mendixcloud.com", "metabaseapp.com", "micro.blog", "mintlify.app", "miraheze.org", "mktoweb.com", "modal.run", "moodlecloud.com", "mosyle.com", "my.salesforce-setup.com", "my.salesforce.com", "mybluehost.me", "myclasscampus.com", "myfritz.net", "myftpupload.com", "myglue.com", "myharavan.com", "myqcloud.com", "myqnapcloud.com", "mysapo.net", "mysharepoint.com", "myshopify.ca", "myshopify.co.uk", "myshopify.com", "myshopify.com.au", "myshopify.de", "myshopify.fr", "myshopify.in", "myshopify.jp", "myvtex.com", "myworkday.com", "myworkdayjobs.com", "n8n.cloud", "neocities.org", "netlify.app", "ngrok-free.app", "ngrok-free.dev", "ngrok.io", "ning.com", "nolt.io", "notion.site", "nuvemshop.com.br", "observablehq.site", "observeinc.com", "octopus.app", "odoo.com", "office365.com", "okta-emea.com", "okta.com", "okta.eu", "oktapreview.com", "on.aws", "ondigitalocean.app", "onelogin.com", "onelogin.eu", "onmicrosoft.cn", "onmicrosoft.com", "onrender.com", "oopy.io", "openproject.com", "oraclecloud.com", "outsystemscloud.com", "owncloud.online", "pagerduty.com", "pagerduty.eu", "pages.dev", "pantheonsite.io", "paperspacegradient.com", "pardot.com", "payhip.com", "peraichi.com", "personio.com", "personio.de", "phacility.com", "pika.page", "pinggy.link", "pipedream.net", "pixieset.com", "planio.com", "platformsh.site", "podia.com", "powerappsportals.com", "powerportals.com", "powerschool.com", "preset.io", "prismic.io", "proboards.com", "proofhub.com", "propelauth.com", "pythonanywhere.com", "qlikcloud.com", "qualtrics.com", "quarto.pub", "quickbase.com", "r2.dev", "railway.app", "readme.io", "readthedocs.io", "reamaze.com", "recruitee.com", "recurly.com", "redmineup.com", "repl.co", "replicate.delivery", "replit.app", "replit.dev", "resourceguruapp.com", "responsys.net", "run.app", "runpod.net", "s3-ap-south-1.amazonaws.com", "s3-eu-west-1.amazonaws.com", "s3-us-east-1.amazonaws.com", "s3-website-eu-west-1.amazonaws.com", "s3-website-us-east-1.amazonaws.com", "s3-website-us-west-2.amazonaws.com", "s3-website.ap-south-1.amazonaws.com", "s3.amazonaws.com", "s3.ap-south-1.amazonaws.com", "s3.eu-west-1.amazonaws.com", "s3.us-east-1.amazonaws.com", "saas.appdynamics.com", "sailpoint.com", "salesforce-communities.com", "salesforce-sites.com", "salesforce.com", "salla.sa", "sandbox.my.salesforce.com", "sanity.studio", "saviyntcloud.com", "schoology.com", "scoro.com", "script.google.com", "sellfy.com", "semaphoreci.com", "sentinelone.net", "serveo.net", "service-now.com", "service-now.eu", "servicenow.com", "sharefile.com", "sharepoint.cn", "sharepoint.com", "sharepointonline.com", "shift4shop.com", "shinyapps.io", "shootproof.com", "shop-pro.jp", "shopifypreview.com", "shoplineapp.com", "shoptet.cz", "showpad.biz", "siteground.site", "skilljar.com", "slab.com", "slack.com", "smugmug.com", "snowflakecomputing.com", "softr.app", "sorryapp.com", "sourceforge.io", "spayee.com", "splunkcloud.com", "spreadshop.com", "square.site", "squarespace.com", "stackblitz.io", "status.io", "statuspage.io", "statuspal.io", "storage.googleapis.com", "storenvy.com", "stores.jp", "strapiapp.com", "streamlit.app", "strikingly.com", "studio.site", "subscribepage.io", "substack.com", "sumtotal.host", "supabase.co", "super.site", "surge.sh", "svbtle.com", "syncromsp.com", "synology.me", "sysaidit.com", "systeme.io", "talentlms.com", "taleo.net", "tastewp.com", "teachable.com", "teachmint.com", "teamcity.cloud", "teamdynamix.com", "teamtailor.com", "testpress.in", "tfs.visualstudio.com", "thinkific.com", "thoughtindustries.com", "thoughtspot.cloud", "tiendanube.com", "tilda.ws", "tistory.com", "topdesk.net", "trafficmanager.net", "trycloudflare.com", "ts.net", "tumblr.com", "twingate.com", "typedream.app", "typeform.com", "typepad.com", "typesense.net", "uc.r.appspot.com", "ucoz.com", "umso.co", "unbouncepages.com", "unfuddle.com", "unicornplatform.page", "unleash-hosted.com", "upvoty.com", "uservoice.com", "vanillaforums.com", "vercel.app", "visualforce.com", "visualstudio.com", "volusion.com", "vtexcommercestable.com.br", "web.app", "web.core.windows.net", "webcontainer-api.io", "webcontainer.io", "webex.com", "webflow.io", "weebly.com", "wiki.gg", "wikia.org", "wildapricot.org", "wistia.com", "wixsite.com", "wixstudio.io", "wordpress.com", "workable.com", "workers.dev", "workramp.com", "wpenginepowered.com", "wpmudev.host", "writefreely.host", "x10host.com", "xecurify.com", "xmatters.com", "youcan.shop", "youtrack.cloud", "zapto.org", "zendesk-eu.com", "zendesk.ae", "zendesk.ca", "zendesk.co.uk", "zendesk.com", "zendesk.com.au", "zendesk.com.br", "zendesk.de", "zendesk.es", "zendesk.eu", "zendesk.fr", "zendesk.in", "zendesk.jp", "zendesk.nl", "zendesk.se", "zendesk.sg", "zenfolio.com", "zid.store", "zitadel.cloud", "zohocommerce.com", "zohocreatorportal.com", "zohodesk.ae", "zohodesk.ca", "zohodesk.com", "zohodesk.com.au", "zohodesk.com.br", "zohodesk.com.cn", "zohodesk.eu", "zohodesk.in", "zohodesk.jp", "zohodesk.sa", "zohoportal.com", "zohopublic.com", "zohosites.com", "zoom.us", "zrok.io", "zscaler.net", "zscalerone.net", "zscalerthree.net", "zscalertwo.net", "zulipchat.com"]);

    const MULTI_PART_SLDS = new Set([
        // India
        'bank.in', 'ernet.in', 'res.in', 'nic.in', 'gov.in', 'co.in', 'ac.in', 'edu.in', 'net.in', 'org.in', 'gen.in', 'firm.in', 'ind.in', 'mil.in',
        // UK
        'gov.uk', 'co.uk', 'org.uk', 'ac.uk', 'net.uk', 'police.uk', 'judiciary.uk', 'nhs.uk',
        // Australia
        'com.au', 'net.au', 'org.au', 'edu.au', 'gov.au',
        // New Zealand
        'govt.nz', 'co.nz', 'ac.nz', 'org.nz', 'net.nz',
        // Canada
        'gc.ca',
        // Brazil
        'com.br', 'gov.br', 'edu.br', 'org.br',
        // Japan
        'co.jp', 'ne.jp', 'or.jp', 'go.jp', 'ac.jp',
        // South Africa
        'co.za', 'gov.za',
        // Middle East & Singapore
        'gov.ae', 'co.ae', 'gov.sg', 'edu.sg', 'com.sg', 'gov.sa'
    ]);

    // Generic stopword sanity guard - prevents ever returning a noise keyword as a platform
    const GENERIC_STOPWORDS = new Set([
        'bank', 'gov', 'nic', 'co', 'com', 'org', 'net', 'edu', 'ac', 'res', 'gen', 'firm', 'ind', 'mil',
        'portal', 'online', 'web', 'login', 'secure', 'auth', 'app', 'account', 'signin', 'signup',
        'admin', 'dashboard', 'corp', 'corporate', 'retail', 'cib'
    ]);

    /**
     * Normalizes a raw input string into a standard FrankPass platform slug.
     * Guaranteed to be identical across Web and Extension.
     */
    function getNormalizedPlatform(raw) {
        if (!raw) return '';
        let platform = raw.toLowerCase().trim();
        
        // 1. Strip protocol, query parameters, hash anchors, path, port, and trailing dots
        platform = platform.replace(/^(https?:\/\/)?/, '').split('?')[0].split('#')[0];
        
        // If it looks like a URL domain with a path (e.g. "github.com/login" or "incometax.gov.in/iec"), strip the path
        if (platform.includes('/') && (raw.startsWith('http') || /^[a-z0-9.-]+(:\d+)?\.[a-z]{2,}\//i.test(platform) || /^[a-z0-9.-]+\.[a-z]{2,}(:\d+)?\//i.test(platform))) {
            platform = platform.split('/')[0];
        }
        platform = platform.replace(/:\d+$/, '').replace(/\.+$/, '');

        // 2. Handle email signatures (treat everything after @ as the platform domain)
        if (platform.includes('@')) {
            platform = platform.split('@')[1];
        }

        // 3. Check Brand TLDs (e.g. .sbi, .google, .youtube, .apple, .aws, .amazon)
        if (platform.endsWith('.sbi')) {
            if (platform.includes('yonobusiness') || platform.includes('corp')) return 'sbicorporate';
            if (platform.includes('card')) return 'sbicard';
            if (platform.includes('securities') || platform.includes('smart')) return 'sbisecurities';
            return 'statebankofindia';
        }
        if (platform.endsWith('.google') || platform.endsWith('.youtube')) {
            return 'google';
        }
        if (platform.endsWith('.apple')) {
            return 'apple';
        }
        if (platform.endsWith('.aws')) {
            return 'aws';
        }
        if (platform.endsWith('.amazon')) {
            return 'amazon';
        }

        // Specific Amazon sub-ecosystem detection (AWS, Seller Central, KDP, Associates, Ads)
        if (platform.includes('.aws.amazon.') || platform === 'aws.amazon.com' || platform.endsWith('.aws.amazon.com') || platform.includes('.signin.aws.amazon.')) {
            return 'aws';
        }
        if (platform.includes('.sellercentral.amazon.') || platform.startsWith('sellercentral.amazon.')) {
            return 'amazonseller';
        }
        if (platform.includes('kdp.amazon.')) {
            return 'amazonkdp';
        }
        if (platform.includes('associates.amazon.') || platform.includes('affiliate-program.amazon.')) {
            return 'amazonassociates';
        }
        if (platform.includes('advertising.amazon.')) {
            return 'amazonads';
        }

        // 4. Priority Check: Direct match in Visual / Subdomain Exception Registry
        if (VISUAL_ALIASES[platform]) {
            return VISUAL_ALIASES[platform];
        }

        // 5. Strip common generic subdomain noise
        const strippedPlatform = platform.replace(/^(www\.|m\.|app\.|login\.|secure\.|auth\.|account\.)/, '');
        if (VISUAL_ALIASES[strippedPlatform]) {
            return VISUAL_ALIASES[strippedPlatform];
        }
        platform = strippedPlatform;
        
        // 6. Strip parenthetical and trailing hyphen acronym suffixes (requires preceding space to protect hyphenated brands)
        platform = platform.replace(/\s+[-–-]\s*[a-z0-9\s]+$/, '');
        platform = platform.replace(/\s*\([^)]*\)/g, '');

        // 7. Check again if cleaned string matches an alias
        if (VISUAL_ALIASES[platform]) {
            return VISUAL_ALIASES[platform];
        }

        const CORP_SUBDOMAIN_RE = /(^|\.)(yonobusiness|corporate|corp|cib)(\.|$)/;
        function resolveCorporateBank(baseDom) {
            if (baseDom === 'sbi') return 'sbicorporate';
            if (baseDom === 'hdfc' || baseDom === 'hdfcbank') return 'hdfccorporate';
            if (baseDom === 'icici' || baseDom === 'icicibank') return 'icicicorporate';
            if (baseDom === 'axis' || baseDom === 'axisbank') return 'axiscorporate';
            if (baseDom === 'kotak') return 'kotakcorporate';
            if (baseDom === 'bob' || baseDom === 'bankofbaroda') return 'bobcorporate';
            if (baseDom === 'pnb') return 'pnbcorporate';
            if (baseDom === 'canara' || baseDom === 'canarabank') return 'canaracorporate';
            if (baseDom === 'unionbank') return 'unionbankcorporate';
            return baseDom + 'corporate';
        }

        // 8. Robust Domain & Subdomain Extraction (handles .bank.in, .co.uk, .com.au, .co.in, .gov.in etc)
        let domainParts = platform.split('.');
        if (domainParts.length >= 3) {
            const lastTwo = domainParts.slice(-2).join('.');
            if (MULTI_PART_SLDS.has(lastTwo) || (domainParts[domainParts.length - 2].length <= 3 && domainParts[domainParts.length - 1].length === 2)) {
                // Suffix is 2-level (e.g. bank.in, co.in, gov.in)
                const baseDomain = domainParts[domainParts.length - 3];
                const subdomains = domainParts.slice(0, domainParts.length - 3).join('.');
                
                // Segment Intelligence for Banking / Corporate Subdomains
                if (CORP_SUBDOMAIN_RE.test(subdomains)) {
                    platform = resolveCorporateBank(baseDomain);
                } else {
                    const rootDom = baseDomain + '.' + lastTwo;
                    const tenant = subdomains ? subdomains.split('.').pop() : '';
                    if (tenant && MULTI_TENANT_DOMAINS.has(rootDom) && !GENERIC_STOPWORDS.has(tenant)) {
                        platform = tenant + '-' + baseDomain;
                    } else {
                        platform = baseDomain;
                    }
                }
            } else {
                // Standard 1-level TLD (e.g. .com, .net, .org, .sbi)
                const baseDomain = domainParts[domainParts.length - 2];
                const subdomains = domainParts.slice(0, domainParts.length - 2).join('.');
                if (CORP_SUBDOMAIN_RE.test(subdomains)) {
                    platform = resolveCorporateBank(baseDomain);
                } else {
                    const rootDom = baseDomain + '.' + domainParts[domainParts.length - 1];
                    const tenant = subdomains ? subdomains.split('.').pop() : '';
                    if (tenant && MULTI_TENANT_DOMAINS.has(rootDom) && !GENERIC_STOPWORDS.has(tenant)) {
                        platform = tenant + '-' + baseDomain;
                    } else {
                        platform = baseDomain;
                    }
                }
            }
        } else if (domainParts.length === 2) {
            platform = domainParts[0];
        } else {
            platform = domainParts[0];
        }
        
        // 9. Stopword Sanity Guard: If extracted platform is a generic stopword, search leftward in domainParts for the real brand
        if (GENERIC_STOPWORDS.has(platform) && domainParts.length > 2) {
            for (let i = domainParts.length - 3; i >= 0; i--) {
                const candidate = domainParts[i].replace(/[^a-z0-9-]/g, '').replace(/^-+|-+$/g, '');
                if (candidate && !GENERIC_STOPWORDS.has(candidate)) {
                    platform = candidate;
                    break;
                }
            }
        }
        
        // 10. Sanitize (preserve letters, numbers, and hyphens to protect against phishing/typosquatting)
        platform = platform.replace(/[^a-z0-9-]/g, '').replace(/^-+|-+$/g, '');

        // 11. Apply Global Aliases (e.g., yt -> google, sbi -> statebankofindia, aws -> aws)
        return GLOBAL_ALIASES[platform] || platform;
    }

    /**
     * Returns the Pretty Name from the platforms list if it exists.
     * @param {string} slug - The normalized slug (e.g., 'facebook')
     * @param {Object} platformDB - The global regionalPlatforms object
     */
    function getPrettyNameFromDB(slug, platformDB) {
        if (!platformDB) return null;
        for (let region in platformDB) {
            const match = platformDB[region].find(p => getNormalizedPlatform(p) === slug);
            if (match) return match;
        }
        return null;
    }

    /**
     * Returns a user-friendly hint indicating how the platform name is interpreted.
     * @param {string} raw - The raw input string.
     */
    function getSeedHint(raw) {
        const normalized = getNormalizedPlatform(raw);
        if (!normalized) return '';
        return 'Using as: "' + normalized + '"';
    }

    /**
     * Curated Master Directory of Banking, ATM Cards, UPI Apps, and Device PIN presets.
     * Guaranteed deterministic zero-collision seeds across Web and Extensions.
     */
    const BANKING_UPI_PLATFORMS = [
        // --- Popular UPI & Payment Apps ---
        'Google Pay (GPay UPI)',
        'PhonePe UPI',
        'Paytm UPI',
        'BHIM UPI',
        'Amazon Pay UPI',
        'CRED UPI',
        'WhatsApp Pay',
        'Navi UPI',
        'Tata Neu UPI',
        'Super.money UPI',
        'Airtel Payments Bank (mPIN)',
        'Jio Payments Bank',
        'Postpe UPI',
        'Slice UPI',

        // --- Major Indian Public & Private Banks (ATM / Debit / mPIN) ---
        'State Bank of India (SBI)',
        'SBI ATM Card',
        'SBI YONO mPIN',
        'HDFC Bank',
        'HDFC Debit Card',
        'HDFC Credit Card',
        'ICICI Bank',
        'ICICI Debit Card',
        'ICICI iMobile mPIN',
        'Axis Bank',
        'Axis ATM Card',
        'Kotak Mahindra Bank',
        'Kotak 811 PIN',
        'Punjab National Bank (PNB)',
        'PNB ONE mPIN',
        'Bank of Baroda (BOB)',
        'Canara Bank',
        'Union Bank of India',
        'IDFC FIRST Bank',
        'IndusInd Bank',
        'Yes Bank',
        'Federal Bank',
        'Central Bank of India',
        'Indian Bank',
        'Bank of India (BOI)',
        'UCO Bank',
        'RBL Bank',
        'Bandhan Bank',
        'Au Small Finance Bank',

        // --- Card Networks & Global Banking ---
        'RuPay Debit Card',
        'Visa Debit Card',
        'Mastercard Debit Card',
        'SBI Credit Card',
        'ICICI Credit Card',
        'HDFC Credit Card',
        'Axis Credit Card',
        'American Express Card',
        'Chase Bank ATM',
        'Bank of America ATM',
        'Wells Fargo ATM',
        'Citibank ATM',
        'Barclays ATM',
        'HSBC Bank ATM',

        // --- Device Locks, SIM & App Verification PINs ---
        'SIM Card PIN (Airtel)',
        'SIM Card PIN (Jio)',
        'SIM Card PIN (Vi / BSNL)',
        'Android Screen Lock PIN',
        'Windows Hello PIN',
        'Apple iPhone Passcode',
        'Samsung Knox PIN',
        'WhatsApp Two-Step Verification PIN',
        'Telegram Cloud PIN'
    ];

    return {
        getNormalizedPlatform: getNormalizedPlatform,
        getPrettyNameFromDB: getPrettyNameFromDB,
        getSeedHint: getSeedHint,
        GLOBAL_ALIASES: GLOBAL_ALIASES,
        VISUAL_ALIASES: VISUAL_ALIASES,
        ECOSYSTEM_LABELS: ECOSYSTEM_LABELS,
        BANKING_UPI_PLATFORMS: BANKING_UPI_PLATFORMS
    };
})();

if (typeof module !== 'undefined' && module.exports) {
    module.exports = FrankPassUtils;
}
