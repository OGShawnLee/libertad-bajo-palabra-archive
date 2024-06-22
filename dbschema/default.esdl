module default {
  type Record {6
    required title: str {
      constraint min_len_value(16);
      constraint max_len_value(256);
    }
    required content: str {
      constraint min_len_value(128);
      constraint max_len_value(4096);
    }
    required created_at: datetime {
      default := datetime_of_statement();
    }
    required updated_at: datetime {
      default := datetime_of_statement();
    }
  }

  type Article extending Record {}
}
