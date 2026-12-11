module default {
  scalar type Action extending enum<ADD, MUTATE, REMOVE>;
  scalar type GEOReach extending enum<LOCAL, STATAL, NATIONAL, INTERNATIONAL>;
  scalar type Topic extending enum<CRIME, CULTURE, ECONOMY, EDUCATION, ENTERNTAINMENT, ENVIRONMENT, HEALTH, OTHER, POLITICS, PRESS_RELEASE, SOCIETY, SCIENCE, SPORTS, TECH>;

  abstract type WithAuthor {
    required author: User;
  }

  abstract type WithCreatedAt {
    required created_at: datetime {
      readonly := true;
      default := std::datetime_of_statement();
    }
  }

  abstract type WithUpdatedAt {
    updated_at: datetime {
      rewrite update using (
        std::datetime_of_statement()
        if <json>__subject__ {**} != <json>__old__ {**}
        else __old__.updated_at
      );
    }
  }

  abstract type WithImage {
    image_url: str {
      annotation description := "The URL generated from Uploadthing. Used for displaying the image."; 
      constraint min_len_value(6);
      constraint max_len_value(256);
    } 
    image_key: str {
      annotation description := "The unique id of the image. Used for deleting the image from Uploadthing."; 
      constraint min_len_value(6);
      constraint max_len_value(256);
    }
  }

  abstract type WithImageInfo extending WithImage {
    image_label: str {
      constraint min_len_value(6);
      constraint max_len_value(256);
    }
    image_src: str {
      constraint min_len_value(3);
      constraint max_len_value(64);
      default := "WEB";
    }
  }

  type User extending WithCreatedAt, WithImage, WithUpdatedAt {
   required name: str {
      constraint min_len_value(8);
      constraint max_len_value(64);
    }
    required display_name: str {
      constraint min_len_value(4);
      constraint max_len_value(16);
      constraint exclusive;
    }
    location: str {
      constraint min_len_value(6);
      constraint max_len_value(32);
    }
    biography: str {
      constraint min_len_value(32);
      constraint max_len_value(1536);
    }
    required email: str {
      constraint min_len_value(3);
      constraint max_len_value(255);
      constraint exclusive;
    }
    required hashed_password: str {
      constraint min_len_value(8);
      constraint max_len_value(128);
    }
  }

  type Log extending WithAuthor, WithCreatedAt {
    required action: Action;
    record: Record {
      on target delete allow;
    }
  }

  type Record extending WithAuthor, WithCreatedAt, WithUpdatedAt {
    required title: str;
    content: str;

    trigger create_insert_log
    after insert 
    for each do (
      insert Log {
        author := __new__.author,
        action := Action.ADD,
        record := __new__
      }
    );

    trigger create_update_log
    after update
    for each 
    when (<json>__old__ {**} != <json>__new__ {**})
    do (
      insert Log {
        author := __new__.author,
        action := Action.MUTATE,
        record := __new__
      }
    );

    trigger create_delete_log
    after delete
    for each do (
      insert Log {
        author := __old__.author,
        action := Action.REMOVE,
        record := __old__
      }
    );
  }

  type Content extending Record, WithImageInfo {
    geographic_reach: GEOReach;
    topics: array<Topic> {
      constraint expression on (
        len(__subject__) > 0 and len(__subject__) < 4
      );
    };
  }

  type Draft extending Content {
    overloaded title: str {
      constraint max_len_value(256);
    }
    can_be_published: bool {
      rewrite insert, update using (
        select exists .content 
          and len(.content) > 512
          and exists .image_url 
          and exists .image_key 
          and exists .image_label 
          and exists .image_src
          and exists .geographic_reach
          and exists .topics
      );
    }
    is_published := (select exists .<draft[is Article]);
  }

  type Article extending Content {
    overloaded required title: str {
      constraint min_len_value(32);
      constraint max_len_value(256);
    }
    overloaded required content: str {
      constraint min_len_value(512);
      constraint max_len_value(4096);
    }
    overloaded required image_key;
    overloaded required image_url;
    overloaded required image_label;
    overloaded required image_src;
    overloaded required geographic_reach;
    overloaded required topics;

    required is_featured: bool {
      default := false;
    }
    draft: Draft {
      annotation description := "The draft from which this article was published.";
      constraint exclusive;
      on target delete allow;
    }
  }

  type Column extending Record {
    overloaded required title: str {
      constraint min_len_value(4);
      constraint max_len_value(32);
    }
    overloaded required content: str {
      constraint min_len_value(256);
      constraint max_len_value(2048);
    }

    last_issued_at: datetime;
    last_updated_at: datetime {
      rewrite update using (
        std::datetime_of_statement()
        if 
          not __specified__.last_issued_at
          or (__subject__.title != __old__.title) 
          or (__subject__.content != __old__.content)
        else __old__.last_updated_at
      );
    }
  }

  type Opinion extending Article {
    required column: Column;

    trigger update_last_issued_at
    after insert, update
    for each do (
      update Column filter .id = __new__.column.id set {
        last_issued_at := std::datetime_of_statement()
      }
    );
  }
}