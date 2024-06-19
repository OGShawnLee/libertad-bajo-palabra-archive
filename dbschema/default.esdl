module default {
  abstract type Record {
    required title: str {
      constraint min_len_value(16);
      constraint max_len_value(256);
    }
    content: str {
      constraint min_len_value(256);
      constraint max_len_value(4096);
    }
    required created_at: datetime {
      default := datetime_of_statement();
    }
    image_url: str {
      constraint max_len_value(256);
    }
    image_source: str {
      constraint min_len_value(3);
      constraint max_len_value(64);
      default := "WEB";
    }
    image_description: str {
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

  type Article extending Record {
    overloaded required content: str;
    overloaded required image_url: str;
    overloaded required image_source: str;
    overloaded required image_description: str;
  }

  type Draft extending Record {}
}