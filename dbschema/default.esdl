module default {
  type Article {
    required title: str {
      constraint min_len_value(16);
      constraint max_len_value(256);
    }
    required content: str {
      constraint min_len_value(256);
      constraint max_len_value(4096);
    }
    required created_at: datetime {
      default := datetime_of_statement();
    }
    required image_url: str {
      constraint max_len_value(256);
    }
    required image_source: str {
      constraint min_len_value(3);
      constraint max_len_value(64);
      default := "WEB";
    }
    required image_description: str {
      constraint min_len_value(6);
      constraint max_len_value(256);
    }

    index fts::index on ((
      fts::with_options(
        .title,
        language := fts::Language.spa,
        weight_category := fts::Weight.A
      ),
      fts::with_options(
        .content,
        language := fts::Language.spa,
        weight_category := fts::Weight.B
      )
    ))
  }

  type Draft extending Article {}
}
