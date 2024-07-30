module default {
  scalar type GEOReach extending enum<LOCAL, STATAL, NATIONAL, INTERNATIONAL>;
  scalar type Topic extending enum<
    CRIME, CULTURE, ECONOMY, EDUCATION, ENTERNTAINMENT, ENVIRONMENT, HEALTH, OTHER, POLITICS, PRESS_RELEASE, SOCIETY, SCIENCE, SPORTS, TECH
  >;

  type User {
    image_key: str;
    image_url: str;
    required name: str {
      constraint min_len_value(20);
      constraint max_len_value(64);
    }
    required display_name: str {
      constraint min_len_value(4);
      constraint max_len_value(16);
      constraint exclusive;
    }
    required email: str {
      constraint min_len_value(3);
      constraint max_len_value(64);
      constraint exclusive;
    }
    location: str {
      constraint min_len_value(6);
      constraint max_len_value(32);
    }
    biography: str {
      constraint min_len_value(32);
      constraint max_len_value(2048);
    }
    required hashed_password: str {
      constraint min_len_value(8);
      constraint max_len_value(128);
    }
    required created_at: datetime {
      readonly := true;
      rewrite insert using (datetime_of_statement());
      default := datetime_of_statement();
    }
  }
}
