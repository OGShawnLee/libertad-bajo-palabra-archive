with article := (select Article filter .id = <uuid>$id),
featured := (select Article 
  filter 
    .id != <uuid>$id and
    article.geographic_reach = .geographic_reach and
    std::contains(.topics, article.topics[0]) and
    .created_at < article.created_at
  order by .created_at desc
  limit 5
),
related := (select Article 
  filter 
    .id != <uuid>$id and 
    .id not in featured.id and
    article.geographic_reach = .geographic_reach and
    .created_at < article.created_at
  order by .created_at desc 
  limit 8
),
select {
  article := (select article {
    id, title, content, created_at, updated_at, image_url, image_description, image_src, geographic_reach, topics
  }),
  featured := (select featured {
    id, title, content, created_at, updated_at, image_url, image_description, image_src, geographic_reach, topics
  }),
  related := (select related {
    id, title, content, created_at, updated_at, image_url, image_description, image_src, geographic_reach, topics
  }),
}