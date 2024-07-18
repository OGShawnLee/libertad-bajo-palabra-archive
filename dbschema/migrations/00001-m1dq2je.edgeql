CREATE MIGRATION m1dq2je33esj4imhjwpj2aolsdcymqthgc6s24zz2gmpcc3wczrz3a
    ONTO initial
{
  CREATE TYPE default::User {
      CREATE REQUIRED PROPERTY avatar_key: std::str {
          SET default := '';
      };
      CREATE REQUIRED PROPERTY avatar_url: std::str {
          SET default := '';
      };
      CREATE REQUIRED PROPERTY created_at: std::datetime {
          SET default := (std::datetime_of_statement());
      };
      CREATE REQUIRED PROPERTY display_name: std::str {
          CREATE CONSTRAINT std::exclusive;
          CREATE CONSTRAINT std::max_len_value(16);
          CREATE CONSTRAINT std::min_len_value(4);
      };
      CREATE REQUIRED PROPERTY email: std::str {
          CREATE CONSTRAINT std::exclusive;
          CREATE CONSTRAINT std::max_len_value(64);
          CREATE CONSTRAINT std::min_len_value(8);
      };
      CREATE REQUIRED PROPERTY hashed_password: std::str {
          CREATE CONSTRAINT std::max_len_value(256);
          CREATE CONSTRAINT std::min_len_value(8);
      };
      CREATE REQUIRED PROPERTY name: std::str {
          CREATE CONSTRAINT std::max_len_value(64);
          CREATE CONSTRAINT std::min_len_value(8);
      };
      CREATE REQUIRED PROPERTY updated_at: std::datetime {
          SET default := (std::datetime_of_statement());
      };
  };
};
