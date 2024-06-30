with collection := (
  select fts::search(Article, <str>$term, language := 'spa')
) select collection.object {
  id, 
  title, 
  content, 
  created_at, 
  image_url,
  image_description,
  image_src,
  geographic_reach,
  topics,
  score := collection.score
} order by collection.object.created_at desc;