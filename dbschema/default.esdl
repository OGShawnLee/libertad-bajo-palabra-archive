module default {
  type Record {
    required title: str {
      constraint min_len_value(16);
      constraint max_len_value(256);
    }
    required content: str {
      constraint min_len_value(128);
      constraint max_len_value(4096);
    }
    required image_url: str {
      constraint max_len_value(256);
    }
    required image_description: str {
      constraint min_len_value(6);
      constraint max_len_value(256);
    }
    required image_src: str {
      constraint min_len_value(3);
      constraint max_len_value(64);
      default := "WEB";
    }
    required created_at: datetime {
      default := datetime_of_statement();
    }
    required updated_at: datetime {
      default := datetime_of_statement();
    }

    index fts::index on ((
      fts::with_options(
        .title,
        language := fts::Language.spa,
        weight_category := fts::Weight.A,
      ),
      fts::with_options(
        .content,
        language := fts::Language.spa,
        weight_category := fts::Weight.B,
      )
    ))
  }

  type Article extending Record {}
}
