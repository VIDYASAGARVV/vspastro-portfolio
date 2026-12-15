// name|region|lat|lon[|IANA tz]  (default tz Asia/Kolkata). Approximate city-centre coordinates.
const RAW = `Hyderabad|Telangana|17.385|78.4867
Secunderabad|Telangana|17.4399|78.4983
Warangal|Telangana|17.9689|79.5941
Hanamkonda|Telangana|18.0|79.55
Karimnagar|Telangana|18.4386|79.1288
Nizamabad|Telangana|18.6725|78.0941
Khammam|Telangana|17.2473|80.1514
Mahabubnagar|Telangana|16.7488|77.9855
Wanaparthy|Telangana|16.3622|78.0636
Nalgonda|Telangana|17.0575|79.2671
Siddipet|Telangana|18.1018|78.852
Suryapet|Telangana|17.1405|79.6236
Miryalaguda|Telangana|16.8734|79.5625
Adilabad|Telangana|19.6641|78.532
Mancherial|Telangana|18.8723|79.4592
Ramagundam|Telangana|18.7557|79.4742
Jagtial|Telangana|18.7895|78.9167
Kamareddy|Telangana|18.3217|78.3417
Medak|Telangana|18.0529|78.2606
Sangareddy|Telangana|17.6247|78.0867
Vikarabad|Telangana|17.338|77.904
Nagarkurnool|Telangana|16.4833|78.3167
Gadwal|Telangana|16.2333|77.8
Narayanpet|Telangana|16.7444|77.4961
Kothagudem|Telangana|17.5539|80.6176
Bhongir|Telangana|17.5139|78.8886
Jangaon|Telangana|17.7239|79.1514
Mahabubabad|Telangana|17.6|80.0
Bodhan|Telangana|18.6636|77.8864
Tandur|Telangana|17.2476|77.5784
Visakhapatnam|Andhra Pradesh|17.6868|83.2185
Vijayawada|Andhra Pradesh|16.5062|80.648
Guntur|Andhra Pradesh|16.3067|80.4365
Tirupati|Andhra Pradesh|13.6288|79.4192
Nellore|Andhra Pradesh|14.4426|79.9865
Kurnool|Andhra Pradesh|15.8281|78.0373
Rajahmundry|Andhra Pradesh|17.0005|81.804
Kakinada|Andhra Pradesh|16.9891|82.2475
Kadapa|Andhra Pradesh|14.4673|78.8242
Anantapur|Andhra Pradesh|14.6819|77.6006
Ongole|Andhra Pradesh|15.5057|80.0499
Eluru|Andhra Pradesh|16.7107|81.0952
Machilipatnam|Andhra Pradesh|16.1875|81.1389
Srikakulam|Andhra Pradesh|18.2949|83.8938
Vizianagaram|Andhra Pradesh|18.1067|83.3956
Chittoor|Andhra Pradesh|13.2172|79.1003
Hindupur|Andhra Pradesh|13.8283|77.4912
Proddatur|Andhra Pradesh|14.7502|78.5481
Nandyal|Andhra Pradesh|15.4786|78.4836
Tenali|Andhra Pradesh|16.2428|80.6402
Amaravati|Andhra Pradesh|16.5731|80.3576
Bhimavaram|Andhra Pradesh|16.5449|81.5212
Narasaraopet|Andhra Pradesh|16.2352|80.0472
Adoni|Andhra Pradesh|15.6322|77.2728
Madanapalle|Andhra Pradesh|13.5503|78.5029
Guntakal|Andhra Pradesh|15.1667|77.3833
Dharmavaram|Andhra Pradesh|14.4144|77.7208
Gudivada|Andhra Pradesh|16.435|80.993
Chirala|Andhra Pradesh|15.8238|80.3521
Chennai|Tamil Nadu|13.0827|80.2707
Coimbatore|Tamil Nadu|11.0168|76.9558
Madurai|Tamil Nadu|9.9252|78.1198
Tiruchirappalli|Tamil Nadu|10.7905|78.7047
Salem|Tamil Nadu|11.6643|78.146
Puducherry|Puducherry|11.9416|79.8083
Bengaluru|Karnataka|12.9716|77.5946
Mysuru|Karnataka|12.2958|76.6394
Mangaluru|Karnataka|12.9141|74.856
Hubballi|Karnataka|15.3647|75.124
Belagavi|Karnataka|15.8497|74.4977
Kochi|Kerala|9.9312|76.2673
Thiruvananthapuram|Kerala|8.5241|76.9366
Kozhikode|Kerala|11.2588|75.7804
Mumbai|Maharashtra|19.076|72.8777
Pune|Maharashtra|18.5204|73.8567
Nagpur|Maharashtra|21.1458|79.0882
Nashik|Maharashtra|19.9975|73.7898
Panaji (Goa)|Goa|15.4909|73.8278
Delhi|Delhi|28.6139|77.209
Noida|Uttar Pradesh|28.5355|77.391
Gurugram|Haryana|28.4595|77.0266
Lucknow|Uttar Pradesh|26.8467|80.9462
Kanpur|Uttar Pradesh|26.4499|80.3319
Varanasi|Uttar Pradesh|25.3176|82.9739
Prayagraj|Uttar Pradesh|25.4358|81.8463
Agra|Uttar Pradesh|27.1767|78.0081
Jaipur|Rajasthan|26.9124|75.7873
Jodhpur|Rajasthan|26.2389|73.0243
Udaipur|Rajasthan|24.5854|73.7125
Ahmedabad|Gujarat|23.0225|72.5714
Surat|Gujarat|21.1702|72.8311
Vadodara|Gujarat|22.3072|73.1812
Rajkot|Gujarat|22.3039|70.8022
Bhopal|Madhya Pradesh|23.2599|77.4126
Indore|Madhya Pradesh|22.7196|75.8577
Gwalior|Madhya Pradesh|26.2183|78.1828
Jabalpur|Madhya Pradesh|23.1815|79.9864
Raipur|Chhattisgarh|21.2514|81.6296
Kolkata|West Bengal|22.5726|88.3639
Patna|Bihar|25.5941|85.1376
Ranchi|Jharkhand|23.3441|85.3096
Bhubaneswar|Odisha|20.2961|85.8245
Cuttack|Odisha|20.4625|85.883
Guwahati|Assam|26.1445|91.7362
Chandigarh|Chandigarh|30.7333|76.7794
Amritsar|Punjab|31.634|74.8723
Ludhiana|Punjab|30.901|75.8573
Dehradun|Uttarakhand|30.3165|78.0322
Haridwar|Uttarakhand|29.9457|78.1642
Shimla|Himachal Pradesh|31.1048|77.1734
Jammu|Jammu & Kashmir|32.7266|74.857
Srinagar|Jammu & Kashmir|34.0837|74.7973
Dubai|UAE|25.2048|55.2708|Asia/Dubai
Doha|Qatar|25.2854|51.531|Asia/Qatar
Riyadh|Saudi Arabia|24.7136|46.6753|Asia/Riyadh
Kuwait City|Kuwait|29.3759|47.9774|Asia/Kuwait
Muscat|Oman|23.588|58.3829|Asia/Muscat
Singapore|Singapore|1.3521|103.8198|Asia/Singapore
Kuala Lumpur|Malaysia|3.139|101.6869|Asia/Kuala_Lumpur
London|United Kingdom|51.5074|-0.1278|Europe/London
New York|USA|40.7128|-74.006|America/New_York
Chicago|USA|41.8781|-87.6298|America/Chicago
Dallas|USA|32.7767|-96.797|America/Chicago
San Francisco|USA|37.7749|-122.4194|America/Los_Angeles
Los Angeles|USA|34.0522|-118.2437|America/Los_Angeles
Toronto|Canada|43.6532|-79.3832|America/Toronto
Sydney|Australia|-33.8688|151.2093|Australia/Sydney
Melbourne|Australia|-37.8136|144.9631|Australia/Melbourne
Kathmandu|Nepal|27.7172|85.324|Asia/Kathmandu
Colombo|Sri Lanka|6.9271|79.8612|Asia/Colombo
Dhaka|Bangladesh|23.8103|90.4125|Asia/Dhaka`;

export const PLACES = RAW.split("\n").map((l) => {
  const [name, region, lat, lon, tz] = l.split("|");
  return { name, region, lat: +lat, lon: +lon, tz: tz || "Asia/Kolkata" };
});

export const searchPlaces = (q) => {
  const s = q.trim().toLowerCase();
  if (s.length < 2) return [];
  return PLACES.filter((p) => p.name.toLowerCase().includes(s) || p.region.toLowerCase().includes(s)).slice(0, 7);
};

export async function searchOnline(q, lang = "en") {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=8&language=${lang}&format=json`;
  const r = await fetch(url);
  if (!r.ok) throw new Error("geo");
  const j = await r.json();
  return (j.results || []).map((x) => ({ name: x.name, region: [x.admin1, x.country].filter(Boolean).join(", "), lat: x.latitude, lon: x.longitude, tz: x.timezone || "Asia/Kolkata" }));
}
