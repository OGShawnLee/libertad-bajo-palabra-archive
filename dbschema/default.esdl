module default {
  type User {
    required avatar_url: str {
      default := "";
    }
    required avatar_key: str {
      default := "";
    }
    required name: str {
      constraint min_len_value(8);
      constraint max_len_value(64);
    }
    required display_name: str {
      constraint min_len_value(4);
      constraint max_len_value(16);
      constraint exclusive;
    }
    required email: str {
      constraint min_len_value(8);
      constraint max_len_value(64);
      constraint exclusive;
    }
    location: str {
      constraint min_len_value(8);
      constraint max_len_value(32);
    }
    biography: str {
      constraint min_len_value(64);
      constraint max_len_value(1536);
    }
    required hashed_password: str {
      constraint min_len_value(8);
      constraint max_len_value(256);
    }
    required created_at: datetime {
      default := std::datetime_of_statement();
    }
    required draft_count: int64 {
      constraint min_value(0); 
      default := 0;
    };
    required log_count: int64 {
      constraint min_value(0); 
      default := 0;
    };
    required updated_at: datetime {
      default := std::datetime_of_statement();
    }
  }

  scalar type Action extending enum<ADD, MUTATE, REMOVE>;

  type Log {
    required author: User;
    article: Draft {
      on target delete allow;
    };
    required action: Action;
    required created_at: datetime {
      default := std::datetime_of_statement();
    }

    trigger log_count_state_increase after insert for each do (
      update User
      filter .id = __new__.author.id
      set {
        log_count := .log_count + 1
      }
    );

    trigger log_count_state_decrease after delete for each do (
      update User
      filter .id = __old__.author.id
      set {
        log_count := .log_count - 1
      }
    );
  }

  scalar type GEOReach extending enum<INTERNATIONAL, NATIONAL, STATAL, LOCAL>;
  scalar type Topic extending enum<CRIME, CULTURE, EDUCATION, ECONOMY, ENVIRONMENT, ENTERNTAINMENT, HEALTH, OTHER, POLITICS, PRESS_RELEASE, SOCIETY, SCIENCE, SPORTS, TECH>;

  type Draft {
    required author: User;
    required title: str {
      constraint min_len_value(32);
      constraint max_len_value(256);
    }
    content: str {
      constraint max_len_value(4096);
    }
    image_url: str;
    image_key: str;
    image_label: str {
      constraint min_len_value(6);
      constraint max_len_value(256);
    }
    image_src: str {
      constraint min_len_value(3);
      constraint max_len_value(64);
      default := "WEB";
    }
    required geographic_reach: GEOReach {
      default := GEOReach.NATIONAL;
    }
    required topics: array<Topic> {
      constraint expression on (
        len(__subject__) > 0 and len(__subject__) < 4
      );
      default := [Topic.OTHER];
    }
    required created_at: datetime {
      rewrite insert using (std::datetime_of_statement());
      default := std::datetime_of_statement();
    }
    updated_at: datetime {
      rewrite update using (datetime_of_statement())
    }

    trigger draft_insert after insert for each do (
      insert Log {
        author := __new__.author,
        article := __new__,
        action := Action.ADD
      }
    );

    trigger draft_count_state_increase after insert for each do (
      update User
      filter .id = __new__.author.id
      set {
        draft_count := .draft_count + 1
      }
    );

    trigger draft_update after update for each do (
      insert Log {
        author := __new__.author,
        article := __new__,
        action := Action.MUTATE
      }
    );

    trigger draft_delete after delete for each do (
      insert Log {
        author := __old__.author,
        article := __old__,
        action := Action.REMOVE
      }
    );

    trigger draft_count_state_decrease after delete for each do (
      update User
      filter .id = __old__.author.id
      set {
        draft_count := .draft_count - 1
      }
    );
  }
}
