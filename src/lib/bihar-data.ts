export interface BiharDistrict {
  id: string;
  name: string;
  division: string;
  majorHubs: string[];
  keyIndustries: string[];
}

export const BIHAR_DISTRICTS: BiharDistrict[] = [
  { id: 'gaya', name: 'Gaya (Headquarters)', division: 'Magadh', majorHubs: ['Gaya City', 'Bodh Gaya', 'Sherghati', 'Tekari'], keyIndustries: ['Textiles', 'Tourism & Hospitality', 'Agro-processing', 'Flour & Rice Mills', 'Trading'] },
  { id: 'patna', name: 'Patna', division: 'Patna', majorHubs: ['Patna City', 'Danapur', 'Fatuha Industrial Area', 'Bihta'], keyIndustries: ['Wholesale Distribution', 'Retail', 'IT & Services', 'Manufacturing', 'Logistics'] },
  { id: 'muzaffarpur', name: 'Muzaffarpur', division: 'Tirhut', majorHubs: ['Muzaffarpur City', 'Bela Industrial Area', 'Motipur'], keyIndustries: ['Textile Cluster', 'Litchi & Food Processing', 'Wholesale Trade', 'Engineering'] },
  { id: 'bhagalpur', name: 'Bhagalpur', division: 'Bhagalpur', majorHubs: ['Bhagalpur Town', 'Naugachia', 'Kahalgaon'], keyIndustries: ['Silk & Handloom', 'Agro Trade', 'Food Products', 'Building Materials'] },
  { id: 'darbhanga', name: 'Darbhanga', division: 'Darbhanga', majorHubs: ['Darbhanga Town', 'Benipur', 'Laheriasarai'], keyIndustries: ['Makhana Processing', 'Fish Farming Trade', 'FMCG Wholesale'] },
  { id: 'purnia', name: 'Purnia', division: 'Purnia', majorHubs: ['Purnia City', 'Gulabbagh Mandi (Largest grain hub)', 'Banmankhi'], keyIndustries: ['Grain Trading & Mandi', 'Corn & Maize Processing', 'Cold Storage', 'Plywood'] },
  { id: 'begusarai', name: 'Begusarai', division: 'Munger', majorHubs: ['Begusarai Town', 'Barauni Industrial Area', 'Teghra'], keyIndustries: ['Fertilizer & Chemicals', 'Petro-ancillaries', 'Manufacturing', 'Transport'] },
  { id: 'nalanda', name: 'Nalanda (Bihar Sharif)', division: 'Patna', majorHubs: ['Bihar Sharif', 'Rajgir', 'Hilsa'], keyIndustries: ['Cold Storage', 'Potato & Vegetable Trade', 'Garment Manufacturing', 'Hospitality'] },
  { id: 'rohtas', name: 'Rohtas (Sasaram)', division: 'Patna', majorHubs: ['Sasaram', 'Dehri-on-Sone', 'Nokha'], keyIndustries: ['Rice Mills Hub', 'Stone & Aggregate Trade', 'Cement Ancillaries'] },
  { id: 'bhojpur', name: 'Bhojpur (Ara)', division: 'Patna', majorHubs: ['Ara', 'Jagdishpur', 'Piro'], keyIndustries: ['Agro Machinery', 'Grain Wholesaling', 'Light Engineering'] },
  { id: 'aurangabad', name: 'Aurangabad', division: 'Magadh', majorHubs: ['Aurangabad Town', 'Daudnagar', 'Rafiganj'], keyIndustries: ['Rice Mills', 'Brick Kilns', 'Transport Logistics', 'Cement Products'] },
  { id: 'nawada', name: 'Nawada', division: 'Magadh', majorHubs: ['Nawada Town', 'Hisua', 'Rajauli'], keyIndustries: ['Bidi Manufacturing', 'Stone Mining', 'Agro Products', 'Timber'] },
  { id: 'jehanabad', name: 'Jehanabad', division: 'Magadh', majorHubs: ['Jehanabad Town', 'Makhdumpur', 'Kako'], keyIndustries: ['Agriculture Trading', 'Textile Retailing', 'Small Scale Fabrication'] },
  { id: 'arwal', name: 'Arwal', division: 'Magadh', majorHubs: ['Arwal Town', 'Kurtha'], keyIndustries: ['Farming Inputs', 'Paddy Trade', 'Rural Retail'] },
  { id: 'saran', name: 'Saran (Chhapra)', division: 'Saran', majorHubs: ['Chhapra', 'Marhaura', 'Sonpur'], keyIndustries: ['Locomotive Ancillaries', 'Sugar & Alcohol', 'Hardware Distribution'] },
  { id: 'siwan', name: 'Siwan', division: 'Saran', majorHubs: ['Siwan Town', 'Mairwa', 'Maharajganj'], keyIndustries: ['Remittance-driven Retail', 'Automobile Dealerships', 'Building Materials'] },
  { id: 'gopalganj', name: 'Gopalganj', division: 'Saran', majorHubs: ['Gopalganj Town', 'Mirganj', 'Barauli'], keyIndustries: ['Sugar Mills', 'Flour Processing', 'Trading'] },
  { id: 'vaishali', name: 'Vaishali (Hajipur)', division: 'Tirhut', majorHubs: ['Hajipur Industrial Area', 'Lalganj', 'Mahuva'], keyIndustries: ['Plastic & Packaging', 'Snacks & Food Processing', 'Dairy Ancillaries'] },
  { id: 'samastipur', name: 'Samastipur', division: 'Darbhanga', majorHubs: ['Samastipur Town', 'Rosera', 'Dalsinghsarai'], keyIndustries: ['Railway Workshops', 'Tobacco & Spice Trade', 'Seed Processing'] },
  { id: 'madhubani', name: 'Madhubani', division: 'Darbhanga', majorHubs: ['Madhubani Town', 'Jhanjharpur', 'Jainagar Border Mandi'], keyIndustries: ['Cross-border Trade', 'Makhana Warehouses', 'Handicrafts'] },
  { id: 'sitamarhi', name: 'Sitamarhi', division: 'Tirhut', majorHubs: ['Sitamarhi Town', 'Bairgania', 'Pupri'], keyIndustries: ['Textile Retailing', 'Sugar Ancillaries', 'Agro Wholesaling'] },
  { id: 'sheohar', name: 'Sheohar', division: 'Tirhut', majorHubs: ['Sheohar Town'], keyIndustries: ['Agro Trading', 'Rural Hardware'] },
  { id: 'champaran_east', name: 'East Champaran (Motihari)', division: 'Tirhut', majorHubs: ['Motihari', 'Raxaul (Dry Port Hub)', 'Chakia'], keyIndustries: ['Import-Export Customs Clearing', 'Warehousing', 'Sugar & Food'] },
  { id: 'champaran_west', name: 'West Champaran (Bettiah)', division: 'Tirhut', majorHubs: ['Bettiah', 'Bagaha', 'Narkatiaganj'], keyIndustries: ['Textile & Garment Park', 'Rice & Sugar Mills', 'Timber Trade'] },
  { id: 'saharsha', name: 'Saharsa', division: 'Kosi', majorHubs: ['Saharsa Town', 'Simri Bakhtiyarpur'], keyIndustries: ['Grain Trade', 'Brick & Tiles', 'Commercial Transport'] },
  { id: 'madhepura', name: 'Madhepura', division: 'Kosi', majorHubs: ['Madhepura Town', 'Murliganj Mandi'], keyIndustries: ['Jute & Maize Trade', 'Locomotive Factory Supply Chain'] },
  { id: 'supaul', name: 'Supaul', division: 'Kosi', majorHubs: ['Supaul Town', 'Birpur', 'Tribeniganj'], keyIndustries: ['Paddy & Wheat Processing', 'Border Commerce'] },
  { id: 'katihar', name: 'Katihar', division: 'Purnia', majorHubs: ['Katihar City', 'Barsoi', 'Manihari'], keyIndustries: ['Jute Mills', 'Railway Junction Logistics', 'FMCG Distribution'] },
  { id: 'araria', name: 'Araria', division: 'Purnia', majorHubs: ['Araria Town', 'Forbesganj Mandi', 'Jogbani Border'], keyIndustries: ['Nepal Cross-border Trade', 'Grain Storage', 'Mustard Oil Mills'] },
  { id: 'kishanganj', name: 'Kishanganj', division: 'Purnia', majorHubs: ['Kishanganj Town', 'Bahadurganj', 'Thakurganj'], keyIndustries: ['Tea Cultivation & Processing', 'Pineapple Warehousing', 'Silk Trade'] },
  { id: 'munger', name: 'Munger', division: 'Munger', majorHubs: ['Munger City', 'Jamalpur', 'Tarapur'], keyIndustries: ['Engineering & Gunsmithing', 'Railway Component Vendors', 'Tobacco Ancillaries'] },
  { id: 'khagaria', name: 'Khagaria', division: 'Munger', majorHubs: ['Khagaria Town', 'Gogri Jamalpur'], keyIndustries: ['Maize Capital of Bihar', 'Corn Processing', 'Cold Chain'] },
  { id: 'jamui', name: 'Jamui', division: 'Munger', majorHubs: ['Jamui Town', 'Jhajha', 'Sono'], keyIndustries: ['Forest Produce', 'Stone Crushing', 'Trading'] },
  { id: 'lakhisarai', name: 'Lakhisarai', division: 'Munger', majorHubs: ['Lakhisarai Town', 'Barahiya'], keyIndustries: ['Sindoor Manufacturing', 'Pulse & Dal Mills', 'Grain Distribution'] },
  { id: 'sheikhpura', name: 'Sheikhpura', division: 'Munger', majorHubs: ['Sheikhpura Town', 'Barbigha'], keyIndustries: ['Stone Mining & Crushers', 'Onion Wholesale Trade'] },
  { id: 'buxar', name: 'Buxar', division: 'Patna', majorHubs: ['Buxar Town', 'Dumraon'], keyIndustries: ['Power Plant Suppliers', 'Rice Mills', 'Timber Wholesalers'] },
  { id: 'kaimur', name: 'Kaimur (Bhabhua)', division: 'Patna', majorHubs: ['Bhabhua', 'Mohania (NH-19 Hub)', 'Ramgarh'], keyIndustries: ['Highway Transport Hub', 'Rice Mills', 'Agro Inputs'] },
  { id: 'banka', name: 'Banka', division: 'Bhagalpur', majorHubs: ['Banka Town', 'Amarpur', 'Chandan'], keyIndustries: ['Handloom Weaving', 'Agro Products', 'Minor Mineral Trade'] }
];

export const BUSINESS_TYPES = [
  'Retail Trade (Kirana, Clothing, Electronics, Hardware)',
  'Wholesale & Distribution (FMCG, Grains, Pharma, Electricals)',
  'Rice Mill / Flour Mill / Dal Mill',
  'Food Processing & Snacks Manufacturing',
  'Manufacturing (Plastics, Metals, Packaging, Garments)',
  'Transport, Logistics & Fleet Operations',
  'Cold Storage & Warehousing',
  'Automobile Service & Dealership',
  'Construction Materials & Brick Kilns',
  'Hospitality, Banquet & Restaurant',
  'Healthcare & Pharma Distribution',
  'Education & Training Institutions',
  'Other Commercial Enterprise'
];
