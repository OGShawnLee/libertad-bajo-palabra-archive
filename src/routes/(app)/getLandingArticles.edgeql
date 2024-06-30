with featured := (select Article order by .created_at desc limit 11)
select {
  featured := (select featured {
    id,
    title,
    content,
    created_at,
    image_url,
    image_src,
    image_description,
    geographic_reach
  }),
  local := (select Article {
    id, 
    title, 
    content, 
    created_at, 
    image_url, 
    image_src, 
    image_description, 
    geographic_reach,
    topics
  } filter .id not in featured.id and .geographic_reach = GEOReach.LOCAL order by .created_at desc limit 3),
  statal := (select Article {
    id, 
    title, 
    content, 
    created_at, 
    image_url, 
    image_src, 
    image_description, 
    geographic_reach,
    topics
  } filter .id not in featured.id and .geographic_reach = GEOReach.STATAL order by .created_at desc limit 3),
  national := (select Article {
    id, 
    title, 
    content, 
    created_at, 
    image_url, 
    image_src, 
    image_description, 
    geographic_reach,
    topics
  } filter .id not in featured.id and .geographic_reach = GEOReach.NATIONAL order by .created_at desc limit 3),
  international := (select Article {
    id, 
    title, 
    content, 
    created_at, 
    image_url, 
    image_src, 
    image_description, 
    geographic_reach,
    topics
  } filter .id not in featured.id and .geographic_reach = GEOReach.INTERNATIONAL order by .created_at desc limit 3)
}