select Article {
  id, 
  title, 
  content, 
  created_at, 
  image_url, 
  image_src, 
  image_description, 
  geographic_reach,
  topics
} filter std::contains(.topics, <Topic>$topic) order by .created_at desc;