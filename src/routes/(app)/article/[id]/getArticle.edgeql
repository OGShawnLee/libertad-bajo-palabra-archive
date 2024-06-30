with article := (select Article filter .id = <uuid>$id)
select {
  article := (select article {
    id, 
    title, 
    content, 
    created_at, 
    updated_at,
    image_url,
    image_description,
    image_src,
    geographic_reach,
    topics,
  }),
  related := (
    select Article {
        id,
        title,
        content,
        created_at,
        updated_at,
        image_url,
        image_description,
        image_src,
        geographic_reach,
        topics,
    } filter 
      .id != <uuid>$id and 
      article.geographic_reach = .geographic_reach and
      .created_at < article.created_at
      order by .created_at desc limit 6)
}