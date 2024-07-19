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
    required updated_at: datetime {
      default := std::datetime_of_statement();
    }
  }
}
