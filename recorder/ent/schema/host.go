package schema

import (
	"regexp"

	"entgo.io/ent"
	"entgo.io/ent/schema/field"
)

// Host holds the schema definition for the Host entity.
type Host struct {
	ent.Schema
}

// Fields of the Host.
func (Host) Fields() []ent.Field {
	return []ent.Field{
		// Int primary key
		field.Int("id").Unique().Immutable(),
		// IPv4 + MAC address
		field.String("ipv4").Match(regexp.MustCompile(`^([0-9]{1,3}\.){3}[0-9]{1,3}$`)).Unique().Immutable(),
		field.String("mac").Match(regexp.MustCompile(`^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$`)).Unique().Immutable(),
		// Amount of packets sent
		field.Int64("packets_sent").Positive().Default(0),
	}
}

// Edges of the Host.
func (Host) Edges() []ent.Edge {
	return nil
}
