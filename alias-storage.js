class AliasStorage {
  constructor() {
    this.aliases = new Map();
    this.initializeSampleData();
  }

  addAlias(member, alias) {
    if (!this.aliases.has(member)) {
      this.aliases.set(member, []);
    }

    const memberAliases = this.aliases.get(member);
    if (!memberAliases.includes(alias.toLowerCase())) {
      memberAliases.push(alias.toLowerCase());
      return true;
    }
    return false;
  }

  removeAlias(member, alias) {
    if (!this.aliases.has(member)) {
      return false;
    }

    const memberAliases = this.aliases.get(member);
    const aliasIndex = memberAliases.indexOf(alias.toLowerCase());

    if (aliasIndex !== -1) {
      memberAliases.splice(aliasIndex, 1);
      return true;
    }
    return false;
  }

  findMember(alias) {
    const searchAlias = alias.toLowerCase();
    for (const [member, aliases] of this.aliases.entries()) {
      if (aliases.includes(searchAlias)) {
        return { member, aliases };
      }
    }
    return null;
  }

  getAllAliases() {
    return Array.from(this.aliases.entries());
  }

  getMembers() {
    return Array.from(this.aliases.keys());
  }
}

export const aliasStorage = new AliasStorage();
