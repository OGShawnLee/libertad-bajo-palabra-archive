module default {
  scalar type GEOReach extending enum<LOCAL, STATAL, NATIONAL, INTERNATIONAL>;
  scalar type Topic extending enum<
    CRIME, CULTURE, ECONOMY, EDUCATION, ENTERTAINMENT, ENVIRONMENT, HEALTH, POLITICS, PRESS_RELEASE, SCIENCE, SOCIETY, SPORTS, TECHNOLOGY, OTHER
  >;

  type Record {
    required title: str {
      constraint min_len_value(16);
      constraint max_len_value(256);
    }
    content: str {
      constraint min_len_value(128);
      constraint max_len_value(4096);
    }
    image_key: str;
    image_url: str {
      constraint max_len_value(256);
    }
    image_description: str {
      constraint min_len_value(6);
      constraint max_len_value(256);
    }
    image_src: str {
      constraint min_len_value(3);
      constraint max_len_value(64);
      default := "WEB";
    }
    geographic_reach: GEOReach {
      default := GEOReach.NATIONAL;
    }
    required created_at: datetime {
      default := datetime_of_statement();
    }
    updated_at: datetime {
      rewrite update using(datetime_of_statement())
    }
    required topics: array<Topic> {
      constraint expression on (
        len(__subject__) >= 1 and len(__subject__) <= 4
      );
      default := [Topic.OTHER];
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

  type Article extending Record {
    overloaded required content;
    overloaded required image_key;
    overloaded required image_url;
    overloaded required image_description;
    overloaded required image_src;
    overloaded required geographic_reach;
  }

  type Draft extending Record {}
}
