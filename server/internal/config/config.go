package config

import (
	"github.com/spf13/viper"
)

type AppConfig struct {
	Server struct {
		Port string `mapstructure:"port"`
	} `mapstructure:"server"`
	Prometheus struct {
		URL     string `mapstructure:"url"`
		Timeout int    `mapstructure:"timeout"`
	} `mapstructure:"prometheus"`
}

func Load(configPath string) (*AppConfig, error) {
	viper.SetConfigFile(configPath)
	viper.AutomaticEnv()

	if err := viper.ReadInConfig(); err != nil {
		return nil, err
	}

	var cfg AppConfig
	if err := viper.Unmarshal(&cfg); err != nil {
		return nil, err
	}

	return &cfg, nil
}
