with featured := (select Article order by .created_at desc limit 5),
politics := (select Article 
  filter 
    .id not in featured.id and
    std::contains(.topics, Topic.POLITICS) 
  order by .created_at desc limit 5
),
crime_international := (select Article 
  filter 
    .id not in featured.id and 
    .id not in politics.id and
    std::contains(.topics, Topic.POLITICS) 
    and .geographic_reach = GEOReach.INTERNATIONAL
  order by .created_at desc limit 5
),
crime_national := (select Article 
  filter 
    .id not in featured.id and 
    .id not in politics.id and
    .id not in crime_international.id and
    std::contains(.topics, Topic.POLITICS) 
    and .geographic_reach = GEOReach.NATIONAL
  order by .created_at desc limit 5
),
crime_statal := (select Article 
  filter .id not in featured.id and
    .id not in politics.id and
    .id not in crime_international.id and
    .id not in crime_national.id and 
    std::contains(.topics, Topic.POLITICS) and 
    .geographic_reach = GEOReach.STATAL
  order by .created_at desc limit 5
),
crime_local := (select Article 
  filter .id not in featured.id and 
    .id not in politics.id and
    .id not in crime_international.id and
    .id not in crime_national.id and
    .id not in crime_statal.id and 
    std::contains(.topics, Topic.POLITICS) and 
    .geographic_reach = GEOReach.LOCAL
  order by .created_at desc limit 5
),
select {
  featured := (select featured {
    id, title, content, created_at, image_url, image_src, image_description, geographic_reach, topics
  }),
  politics := (select politics {
    id, title, content, created_at, image_url, image_src, image_description, geographic_reach, topics
  }),
  crime := (select {
    international := (select crime_international {
      id, title, content, created_at, image_url, image_src, image_description, geographic_reach, topics
    }),
    national := (select crime_national {
      id, title, content, created_at, image_url, image_src, image_description, geographic_reach, topics
    }),
    statal := (select crime_statal {
      id, title, content, created_at, image_url, image_src, image_description, geographic_reach, topics
    }),
    local := (select crime_local {
      id, title, content, created_at, image_url, image_src, image_description, geographic_reach, topics
    }),
  })
}