with matches := (fts::search(News, <str>$term, language := 'spa')) 
select matches.object {
  id, 
  title, 
  content, 
  picture: { id, image_label, image_src, image_url },
  created_at,
  updated_at,
  geographic_reach,
  topics,
  score := matches.score
} filter 
  matches.object.geographic_reach = <GEOReach>$reach 
  and all(array_unpack(<array<Topic>>$topics) in array_unpack(matches.object.topics))
order by matches.score desc;