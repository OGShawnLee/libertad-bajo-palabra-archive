module Metrics {
  type Author {
    required author: default::User {
      constraint exclusive;
    }
    article_count := .news_count + .opinion_count; 
    bookmark_count := (
      select count((select default::Bookmark filter .author.id = __source__.author.id))
    );
    required draft_count: int32 {
      constraint min_value(0);
      default := 0;
    }
    required column_count: int16 {
      constraint min_value(0);
      default := 0;
    }
    required news_count: int32 {
      constraint min_value(0);
      default := 0;
    }
    required opinion_count: int32 {
      constraint min_value(0);
      default := 0;
    }
    log_count := (
      select count((select default::Log filter .author.id = __source__.author.id))
    );
  }

  type Article {
    required article: default::Article {
      constraint exclusive;
    }
    view_count: int64 {
      constraint min_value(0);
      default := 0;
    }
  }

  type Column {
    required column: default::Column {
      constraint exclusive;
    }
    required opinion_count: int32 {
      constraint min_value(0);
      default := 0;
    }
    required view_count: int64 {
      constraint min_value(0);
      default := 0;
    }
  }
}

module default {
  scalar type Action extending enum <ADD, EDIT, REMOVE>;
  scalar type GEOReach extending enum<LOCAL, STATAL, NATIONAL, INTERNATIONAL>;
  scalar type Topic extending enum<
    CRIME, CULTURE, ECONOMY, EDUCATION, ENTERNTAINMENT, ENVIRONMENT, HEALTH, OTHER, POLITICS, PRESS_RELEASE, SOCIETY, SCIENCE, SPORTS, TECH
  >;
  scalar type Counter extending sequence;

  global current_user_id: uuid;

  type Image {
    annotation description := "An image can be owned by an user, draft or article."; 

    required image_url: str {
      annotation description := "The URL generated from Uploadthing. Used for displaying the image."; 
      constraint min_len_value(6);
      constraint max_len_value(256);
      constraint exclusive;
    } 
    required image_key: str {
      annotation description := "The unique id of the image. Used for deleting the image from Uploadthing."; 
      constraint min_len_value(6);
      constraint max_len_value(256);
      constraint exclusive;
    }

    is_orphan := (select not exists .<image);
  }

  abstract type Picture {
    required image: Image;
    image_id := .image.id;
    image_url := .image.image_url;
    image_key := .image.image_key;
    image_label: str {
      constraint min_len_value(6);
      constraint max_len_value(256);
    }
    image_src: str {
      constraint min_len_value(3);
      constraint max_len_value(64);
    }
    updated_at: datetime {
      rewrite update using (
        std::datetime_of_statement()
        if <json>__subject__ {**} != <json>__old__ {**}
        else __old__.updated_at
      );
    }
  }

  type DraftPicture extending Picture {
    overloaded required image: Image {
      constraint exclusive;
    }
  }

  type ArticlePicture extending Picture {
    overloaded required image: Image {
      constraint exclusive;
    }
    overloaded required image_label: str;
    overloaded required image_src: str;
  }

  type User {
    image: Image {
      constraint exclusive;
    }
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
      constraint max_len_value(4096);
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
    last_published_at: datetime {
      annotation description := "When this user last published an article";
    }
    metrics := (select Metrics::Author filter .author.id = __source__.id);

    trigger create_user_metrics 
    after insert 
    for each do (
      insert Metrics::Author {
        author := __new__
      }
    );
  }

  type Log {
    required author: User;
    record: Record {
      on target delete allow;
    } 
    required action: Action;
    required created_at: datetime {
      readonly := true;
      rewrite insert using (datetime_of_statement());
      default := datetime_of_statement();
    }
  }

  type Record {
    required author: User;
    required title: str;
    clean_title := str_trim(str_lower(.title));
    content: str;
    text: str;
    required created_at: datetime {
      readonly := true;
      rewrite insert using (datetime_of_statement());
      default := datetime_of_statement();
    }

    trigger create_add_log
    after insert
    for each do (
      insert Log {
        author := __new__.author,
        record := __new__,
        action := Action.ADD
      }
    );

    trigger create_edit_log
    after update 
    for each do (    
      insert Log {
        author := __new__.author,
        record := __new__,
        action := Action.EDIT
      }
    );

    trigger create_remove_log
    after delete
    for each do (
      insert Log {
        author := __old__.author,
        record := __old__,
        action := Action.REMOVE
      }
    );

    index fts::index on ((
      fts::with_options(
        .title,
        language := fts::Language.spa,
        weight_category := fts::Weight.A,
      ),
      fts::with_options(
        .text,
        language := fts::Language.spa,
        weight_category := fts::Weight.B,
      )
    ));
  }

  type Draft extending Record {
    article := (select Article filter .draft.id = __source__.id);
    column: Column;
    overloaded required title: str {
      constraint min_len_value(32);
      constraint max_len_value(256);
    } 
    overloaded content: str {
      constraint min_len_value(512);
      constraint max_len_value(8192);
    }
    overloaded text: str {
      constraint min_len_value(256);
      constraint max_len_value(8192);
    }
    picture: DraftPicture {
      constraint exclusive;
      on source delete delete target;
    }
    geographic_reach: GEOReach;
    topics: array<Topic> {
      constraint expression on (
        len(__subject__) > 0 and len(__subject__) < 4
      );
    }
    has_basic_information: bool {
      rewrite insert, update using (
        select exists .content 
          and exists .picture
          and len(.content) > 512
      );
    }
    can_be_published_as_notice: bool {
      rewrite insert, update using (
        select .has_basic_information
          and exists .geographic_reach
          and exists .topics
      );
    }
    can_be_published_as_opinion := (
      select __source__.has_basic_information and exists __source__.column
    );
    is_different_picture := (
      select exists .picture and exists .article 
        and (
          .picture.image != .article.picture.image
          or .picture.image_label != .article.picture.image_label
          or .picture.image_src != .article.picture.image_src
        )
    );
    is_different_article := (
      select exists .article
      and (
        .title != .article.title
        or .content != .article.content
        or .text != .article.text
        or .geographic_reach != .article.geographic_reach
        or .topics != .article.topics
      )
    );
    is_different_opinion := (
      select exists .article
      and (
        .title != .article.title
        or .content != .article.content
        or .text != .article.text
        or .column != .article[is Opinion].column
      )
    );
    required updated_at: datetime {
      rewrite insert using (datetime_of_statement());
      rewrite update using (
        std::datetime_of_statement()
        if <json>__subject__ {**} != <json>__old__ {**}
        else __old__.updated_at
      );
      default := datetime_of_statement();
    }

    trigger delete_old_picture
    after update
    for each 
    when (__old__.picture.id != __new__.picture.id)
    do (
      delete DraftPicture filter .id = __old__.picture.id
    );

    trigger increment_draft_count
    after insert
    for each do (
      update Metrics::Author 
      filter .author.id = __new__.author.id
      set {
        draft_count := .draft_count + 1
      } 
    );

    trigger decrement_draft_count
    after delete
    for all do (
      update Metrics::Author
      filter .author.id = __old__.author.id
      set {
        draft_count := (
          select count((select Draft filter .author.id = __old__.author.id))
        )
      }
    );

    constraint exclusive on (.clean_title);
  }

  type Article extending Record {
    required number: Counter {
      constraint exclusive;
    }
    draft: Draft {
      on target delete allow;
      constraint exclusive;
    }
    overloaded required title: str {
      constraint min_len_value(32);
      constraint max_len_value(256);
    } 
    overloaded required content: str {
      constraint min_len_value(512);
      constraint max_len_value(8192);
    }
    overloaded required text: str {
      constraint min_len_value(256);
      constraint max_len_value(8192);
    }
    required picture: ArticlePicture {
      constraint exclusive;
    }
    geographic_reach: GEOReach;
    topics: array<Topic> {
      constraint expression on (
        len(__subject__) > 0 and len(__subject__) < 4
      );
    }
    required updated_at: datetime {
      rewrite insert using (datetime_of_statement());
      rewrite update using (
        std::datetime_of_statement()
        if <json>__subject__ {**} != <json>__old__ {**}
        else __old__.updated_at
      );
      default := datetime_of_statement();
    }
    metrics := (select Metrics::Article filter .article.id = __source__.id);

    is_bookmarked := (
      select exists (
        select Bookmark filter .article.id = __source__.id and .author.id = global current_user_id
      )
    );

    trigger delete_old_picture
    after update
    for each 
    when (__old__.picture.id != __new__.picture.id)
    do (
      delete ArticlePicture filter .id = __old__.picture.id
    );

    trigger create_article_metrics 
    after insert 
    for each do (
      insert Metrics::Article {
        article := __new__
      }
    );

    trigger update_user_last_published_at 
    after insert 
    for each do (
      update User filter .id = __new__.author.id
      set {
        last_published_at := __new__.created_at
      }
    );

    constraint exclusive on (.clean_title);
  } 

  type News extending Article {
    overloaded required geographic_reach;
    overloaded required topics;

    trigger increment_user_metrics_notice_count
    after insert 
    for each do (
      update Metrics::Author filter .author.id = __new__.author.id
      set {
        news_count := .news_count + 1
      }
    );
  }

  type Opinion extending Article {
    required column: Column;

    trigger update_column_last_issued_at
    after insert 
    for each do (
      update Column filter .id = __new__.column.id
      set {
        last_issued_at := __new__.created_at
      }
    );

    trigger increment_user_metrics_opinion_count
    after insert 
    for each do (
      update Metrics::Author filter .author.id = __new__.author.id
      set {
        opinion_count := .opinion_count + 1
      }
    );

    trigger increment_column_metrics_opinion_count
    after insert 
    for each do (
      update Metrics::Column filter .column.id = __new__.column.id
      set {
        opinion_count := .opinion_count + 1
      }
    );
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
    required updated_at: datetime {
      rewrite insert using (datetime_of_statement());
      rewrite update using (
        std::datetime_of_statement()
        if 
          not __specified__.last_issued_at
          or (__subject__.title != __old__.title) 
          or (__subject__.content != __old__.content)
        else __old__.updated_at
      );
      default := datetime_of_statement();
    }
    metrics := (select Metrics::Column filter .column.id = __source__.id);

    trigger create_column_metrics 
    after insert 
    for each do (
      insert Metrics::Column {
        column := __new__
      }
    );

    trigger increment_user_metrics_column_count
    after insert 
    for each do (
      update Metrics::Author filter .author.id = __new__.author.id
      set {
        column_count := .column_count + 1
      }
    );
  }

  type Bookmark {
    required author: User;
    required article: Article {
      on target delete delete source;
    }
    required created_at: datetime {
      readonly := true;
      rewrite insert using (datetime_of_statement());
      default := datetime_of_statement();
    }

    constraint exclusive on ((.author, .article));
  }
}
